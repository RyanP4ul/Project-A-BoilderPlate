import { PUBLIC_BACKEND_URL } from '$env/static/public';
import type { User } from '$lib/types/auth.types';
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

interface AuthData {
	user: User | null;
	accessToken: string | null;
	isAuthenticated: boolean;
}

export const load: LayoutServerLoad = async ({ fetch }) => {
	let authData: AuthData = {
		user: null,
		accessToken: null,
		isAuthenticated: false
	};

	try {
		// Try to refresh the access token using the httpOnly cookie
		const refreshResponse = await fetch(`${PUBLIC_BACKEND_URL}/api/auth/refresh`, {
			method: 'POST',
			credentials: 'include'
		});

		if (refreshResponse.ok) {
			const refreshData = await refreshResponse.json();
			if (refreshData.success && refreshData.data?.accessToken) {
				const accessToken = refreshData.data.accessToken;

				// Now get user info with the new access token
				const userResponse = await fetch(`${PUBLIC_BACKEND_URL}/api/auth/me`, {
					method: 'GET',
					headers: {
						Authorization: `Bearer ${accessToken}`,
						'Content-Type': 'application/json'
					},
					credentials: 'include'
				});

				if (userResponse.ok) {
					const userData = await userResponse.json();
					if (userData.success && userData.data?.user) {
						authData = {
							user: userData.data.user,
							accessToken: accessToken,
							isAuthenticated: true
						};
					}
				}
			}
		}
	} catch (error) {
		console.error('Auth refresh failed');
	}

	if (!authData.isAuthenticated) {
		redirect(302, '/login');
		return;
	}

	return authData;
};
