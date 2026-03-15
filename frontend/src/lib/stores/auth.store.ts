import { writable, derived } from 'svelte/store';
import type { User } from '$lib/types/auth.types';

interface AuthState {
	user: User | null;
	accessToken: string | null;
	isAuthenticated: boolean;
	isLoading: boolean;
}

const initialState: AuthState = {
	user: null,
	accessToken: null,
	isAuthenticated: false,
	isLoading: true
};

function createAuthStore() {
	const { subscribe, set, update } = writable<AuthState>(initialState);

	return {
		subscribe,

		setAuth: (user: User, accessToken: string) => {
			update((state) => ({
				...state,
				user,
				accessToken,
				isAuthenticated: true,
				isLoading: false
			}));
		},

		updateAccessToken: (accessToken: string) => {
			update((state) => ({
				...state,
				accessToken
			}));
		},

		clearAuth: () => {
			set({
				user: null,
				accessToken: null,
				isAuthenticated: false,
				isLoading: false
			});
		},

		setLoading: (isLoading: boolean) => {
			update((state) => ({ ...state, isLoading }));
		}
	};
}

export const authStore = createAuthStore();

// Derived stores
export const user = derived(authStore, ($authStore) => $authStore.user);
export const isAuthenticated = derived(authStore, ($authStore) => $authStore.isAuthenticated);
export const isLoading = derived(authStore, ($authStore) => $authStore.isLoading);
