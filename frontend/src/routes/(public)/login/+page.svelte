<script lang="ts">
	import { goto } from '$app/navigation';
	import { apiClient } from '$lib/api/client';

	let email = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleLogin() {
		if (!email || !password) {
			error = 'Please fill in all fields';
			return;
		}

		loading = true;
		error = '';

		try {
			const response = await apiClient.login({ email, password });

			if (response.success) {
				goto('/admin');
			} else {
				error = response.error || 'Login failed';
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'Login failed';
		} finally {
			loading = false;
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-100">
	<form
		class="w-full max-w-sm rounded bg-white p-8 shadow-md"
		onsubmit={(e) => {
			e.preventDefault();
			handleLogin();
		}}
	>
		<h2 class="mb-6 text-center text-2xl font-bold">Login</h2>
		<div class="mb-4">
			<label class="mb-2 block text-gray-700" for="email">Email</label>
			<input
				class="w-full rounded border px-3 py-2 focus:border-blue-300 focus:ring focus:outline-none"
				type="email"
				id="email"
				placeholder="Email"
				bind:value={email}
				disabled={loading}
				required
			/>
		</div>
		<div class="mb-6">
			<label class="mb-2 block text-gray-700" for="password">Password</label>
			<input
				class="w-full rounded border px-3 py-2 focus:border-blue-300 focus:ring focus:outline-none"
				type="password"
				id="password"
				placeholder="Password"
				bind:value={password}
				disabled={loading}
				required
			/>
		</div>
		{#if error}
			<div class="rounded-md bg-red-50 p-3 text-sm text-red-800">
				{error}
			</div>
		{/if}
		<button
			type="submit"
			class="mt-5 w-full rounded bg-blue-500 py-2 text-white transition hover:bg-blue-600"
			disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button
		>
		<button
			type="submit"
			class="mt-5 w-full rounded bg-green-700 py-2 text-white transition hover:bg-green-800"
			disabled={loading}
			onclick={() => goto('/register')}>Register</button
		>
	</form>
</div>
