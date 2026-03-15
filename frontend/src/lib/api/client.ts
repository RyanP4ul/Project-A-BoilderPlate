import { authStore } from '$lib/stores/auth.store';
import { PUBLIC_BACKEND_URL } from '$env/static/public';
import type {
	AuthResponse,
	LoginCredentials,
	RefreshResponse,
	RegisterCredentials
} from '$lib/types/auth.types';

class ApiClient {
	private accessToken: string | null = null;
	private refreshPromise: Promise<void> | null = null;

	constructor() {
		authStore.subscribe((state) => {
			this.accessToken = state.accessToken;
		});
	}

	async getMe() {
		return this.request('auth/me', { method: 'GET' });
	}

	private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			...(options.headers as Record<string, string>)
		};

		// Add access token if available
		if (this.accessToken) {
			headers['Authorization'] = `Bearer ${this.accessToken}`;
		}

		let response = await fetch(`${PUBLIC_BACKEND_URL}/api/${endpoint}`, {
			...options,
			headers: headers as HeadersInit,
			credentials: 'include' // Include cookies for refresh token
		});

		// If unauthorized, try to refresh token
		if (response.status === 401 && this.accessToken) {
			await this.refreshAccessToken();

			// Retry request with new token
			if (this.accessToken) {
				headers['Authorization'] = `Bearer ${this.accessToken}`;
				response = await fetch(`${PUBLIC_BACKEND_URL}/api/${endpoint}`, {
					...options,
					headers: headers as HeadersInit,
					credentials: 'include'
				});
			}
		}

		if (!response.ok) {
			const error = await response.json().catch(() => ({ error: 'Request failed' }));
			throw new Error(error.error || 'Request failed');
		}

		return response.json();
	}

	async login(credentials: LoginCredentials): Promise<AuthResponse> {
		const response = await fetch(`${PUBLIC_BACKEND_URL}/api/auth/login`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(credentials),
			credentials: 'include'
		});

		const result: AuthResponse = await response.json();

		if (result.success && result.data) {
			this.accessToken = result.data.access_token;
			authStore.setAuth(result.data.user, result.data.access_token);
		}

		return result;
	}

	async register(credentials: RegisterCredentials): Promise<AuthResponse> {
		const response = await fetch(`${PUBLIC_BACKEND_URL}/api/auth/register`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(credentials),
			credentials: 'include'
		});

		const data: AuthResponse = await response.json();

		if (data.success && data.data) {
			this.accessToken = data.data.access_token;
			authStore.setAuth(data.data.user, data.data.access_token);
		}

		return data;
	}

	async logout(): Promise<void> {
		try {
			await fetch(`${PUBLIC_BACKEND_URL}/api/auth/logout`, {
				method: 'POST',
				credentials: 'include'
			});
		} finally {
			this.accessToken = null;
			authStore.clearAuth();
		}
	}

	private async refreshAccessToken(): Promise<void> {
		// Prevent multiple simultaneous refresh requests
		if (this.refreshPromise) {
			return this.refreshPromise;
		}

		this.refreshPromise = (async () => {
			try {
				const response = await fetch(`${PUBLIC_BACKEND_URL}/api/auth/refresh`, {
					method: 'POST',
					credentials: 'include'
				});

				if (!response.ok) {
					throw new Error('Token refresh failed');
				}

				const result: RefreshResponse = await response.json();

				if (result.success && result.data?.access_token) {
					this.accessToken = result.data.access_token;
					authStore.updateAccessToken(result.data.access_token);
				} else {
					throw new Error('Token refresh failed');
				}
			} catch (error) {
				// Clear auth state on refresh failure
				authStore.clearAuth();
				throw error;
			} finally {
				this.refreshPromise = null;
			}
		})();

		return this.refreshPromise;
	}
}

export const apiClient = new ApiClient();
