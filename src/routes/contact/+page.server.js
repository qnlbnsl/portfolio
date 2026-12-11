import { fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { submitContact } from '$lib/server/contact.js';

// A form that posts to the server cannot be built ahead of time.
export const prerender = false;

export const actions = {
	/** @param {import('@sveltejs/kit').RequestEvent} event */
	default: async ({ request, fetch }) => {
		let formData;
		try {
			formData = await request.formData();
		} catch {
			return fail(
				400,
				/** @type {import('$lib/server/contact.js').ContactData} */ ({
					error: 'The form could not be read. Please try again.',
					name: '',
					email: '',
					message: ''
				})
			);
		}
		const result = await submitContact(formData, {
			apiKey: env.TODOIST_API_KEY,
			projectId: env.TODOIST_PROJECT_ID,
			fetcher: fetch
		});
		return result.status === 200 ? result.data : fail(result.status, result.data);
	}
};
