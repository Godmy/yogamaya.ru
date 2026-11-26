import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { dirname } from 'node:path';
import { createRequire } from 'node:module';

const stylistLib = dirname(createRequire(import.meta.url).resolve('stylist-svelte'));

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		typescript: {
			config(tsconfig) {
				const svelteDir = dirname(createRequire(import.meta.url).resolve('svelte/package.json'));
				tsconfig.compilerOptions.paths = {
					...tsconfig.compilerOptions.paths,
					svelte: [svelteDir],
					'svelte/*': [svelteDir + '/*']
				};
			}
		},
		adapter: adapter({
			routes: {
				include: ['/*'],
				exclude: ['<all>']
			}
		}),
		alias: {
			$lib: './src/lib',
			$types: './src/lib/types',
			$stylist: stylistLib
		}
	}
};

export default config;
