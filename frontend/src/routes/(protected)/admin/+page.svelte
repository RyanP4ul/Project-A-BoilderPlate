<script lang="ts">
	import { goto } from '$app/navigation';
	import { apiClient } from '$lib/api/client';
	import { authStore } from '$lib/stores/auth.store';

	const onLogoutClick = async () => {
		await apiClient.logout();
		goto('/login');
	};
</script>

<div class="flex h-screen w-screen items-center justify-center">
	<div class="flex flex-col items-center space-y-4">
		<div class="text-2xl font-bold">
			Welcome <span class="pl-2 text-red-400"
				>{$authStore.user?.email || '...'} {$authStore.user?.role}</span
			>
		</div>
		<button class="cursor-pointer rounded bg-red-500 px-4 py-2 text-white" onclick={onLogoutClick}
			>Logout</button
		>
	</div>
</div>
