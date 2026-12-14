import { site } from '$lib/site.js';
import { projects } from '$lib/data/projects.js';
import { getPosts } from '$lib/server/posts.js';

export const prerender = true;

export function GET() {
	const pages = [
		{ path: '', date: '' },
		...['/projects', '/blog', '/experience', '/story', '/contact', '/play'].map((path) => ({
			path,
			date: ''
		})),
		...projects.map((project) => ({ path: `/projects/${project.id}`, date: '' })),
		...getPosts().map((post) => ({ path: `/blog/${post.id}`, date: post.date }))
	];
	const urls = pages
		.map(
			({ path, date }) =>
				`	<url><loc>${site.origin}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`
		)
		.join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
