import { skillMarkdown } from '$lib/skills/investigate-first.js';

export function GET() {
	return new Response(skillMarkdown, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Content-Disposition': 'attachment; filename="investigate-first.md"',
			'X-Content-Type-Options': 'nosniff'
		}
	});
}
