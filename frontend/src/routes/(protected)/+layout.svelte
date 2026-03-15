<script lang="ts">
	import { authStore } from '$lib/stores/auth.store';

	let { data, children } = $props();

	$effect(() => {
		if (data && data.user && data.accessToken) {
			authStore.setAuth(data.user, data.accessToken);
		} else {
			authStore.clearAuth();
		}
	});
</script>

{@render children()}
