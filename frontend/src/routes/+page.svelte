<script>
	import { goto } from '$app/navigation';
</script>

<div class="flex h-screen w-screen items-center justify-center">
	<div class="flex flex-col items-center space-y-4">
		<div class="text-2xl font-bold">Realtime + Single Page Application BoilderPlate</div>
		<div>
			<button
				class="cursor-pointer rounded bg-blue-500 px-4 py-2 text-white"
				onclick={() => goto('/login')}>Login</button
			>
			<button
				class="cursor-pointer rounded bg-green-700 px-4 py-2 text-white"
				onclick={() => goto('/register')}>Register</button
			>
		</div>
	</div>
</div>
