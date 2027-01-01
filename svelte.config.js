import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-vercel';
import { headingIds } from './src/lib/utils/heading-ids.js';

const config = {
	kit: {
		adapter: adapter()
	},
	preprocess: [mdsvex({ smartypants: true, extensions: ['.svx'], rehypePlugins: [headingIds] })],
	extensions: ['.svelte', '.svx']
};

export default config;
