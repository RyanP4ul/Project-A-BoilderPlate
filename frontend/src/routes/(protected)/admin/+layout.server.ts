import type { LayoutServerLoad } from './$types';
import { ROLES } from '$lib/types/auth.types';
import { redirect } from '@sveltejs/kit';

export const load: LayoutServerLoad = async ({ parent }) => {
	const parentData = await parent();

	if (!parentData.user) throw redirect(302, '/login');

	if (parentData.user.role !== ROLES.ADMIN) {
		throw redirect(302, '/');
	}

	return parentData;
};
