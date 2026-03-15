export const ROLES = {
	ADMIN: 'admin',
	USER: 'user'
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export interface User {
	id: string;
	email: string;
	role: Role;
}

export interface LoginCredentials {
	email: string;
	password: string;
}

export interface RegisterCredentials {
	email: string;
	password: string;
}

export interface AuthResponse {
	success: boolean;
	data?: {
		user: User;
		access_token: string;
	};
	error?: string;
}

export interface RefreshResponse {
	success: boolean;
	data?: {
		access_token: string;
	};
	error?: string;
}
