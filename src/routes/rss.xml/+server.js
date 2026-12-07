import { site } from '$lib/site.js';
import { getCurrentPosts } from '$lib/server/posts.js';
import { labelOf } from '$lib/utils/posts.js';

export const prerender = true;

/** @param {string} value */
const escape = (value) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
	// A feed entry needs a date, so undated posts are left to the blog page.
	const items = getCurrentPosts()
		.filter((post) => post.date)
		.map(
			(post) => `		<item>
			<title>${escape(post.title)}</title>
			<link>${site.origin}/blog/${post.id}</link>
			<guid isPermaLink="true">${site.origin}/blog/${post.id}</guid>
			<pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate>
			<category>${labelOf(post)}</category>
			<description>${escape(post.description)}</description>
		</item>`
		)
		.join('\n');

	const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escape(site.name)} — Blog</title>
		<link>${site.origin}/blog</link>
		<description>${escape(site.description)}</description>
		<language>en</language>
		<atom:link href="${site.origin}/rss.xml" rel="self" type="application/rss+xml" />
${items}
	</channel>
</rss>
`;
	return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
