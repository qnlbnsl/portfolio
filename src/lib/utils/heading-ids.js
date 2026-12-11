import { createSlugger } from './slug.js';

/** @typedef {{type: string, tagName?: string, value?: string, properties?: Record<string, unknown>, children?: HastNode[]}} HastNode */

/** @param {HastNode} node @returns {string} */
function textOf(node) {
	if (node.type === 'text') return node.value ?? '';
	return (node.children ?? []).map(textOf).join('');
}

/**
 * A rehype plugin for mdsvex (see svelte.config.js). It gives every h2 and h3
 * in an article an id, so the table of contents the server renders from
 * headingsOf() in posts.js can link to a section without JavaScript.
 */
export function headingIds() {
	return (/** @type {HastNode} */ tree) => {
		// Only h2 headings appear in the table of contents, so they are numbered
		// on their own; an h3 gets a prefixed id from a separate counter.
		const section = createSlugger();
		const subsection = createSlugger();
		for (const node of tree.children ?? []) {
			if (node.type !== 'element') continue;
			if (node.tagName === 'h2')
				node.properties = { ...node.properties, id: section(textOf(node)) };
			if (node.tagName === 'h3')
				node.properties = { ...node.properties, id: `sub-${subsection(textOf(node))}` };
		}
	};
}
