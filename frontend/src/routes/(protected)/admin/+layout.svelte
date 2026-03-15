<script lang="ts">
	import { goto } from '$app/navigation';

	let { children } = $props();
</script>

<div class="flex flex-col items-center space-y-4">
	<div class="flex space-x-2 border-b">
		<button class="px-4 py-2 font-semibold" onclick={() => goto('/admin')}>Admin</button>
		<button class="px-4 py-2 font-semibold" onclick={() => goto('/admin/page-1')}>Page 1</button>
		<button class="px-4 py-2 font-semibold" onclick={() => goto('/admin/page-2')}>Page 2</button>
	</div>
</div>

{@render children()}
