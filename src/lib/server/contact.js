/**
 * @typedef {'name' | 'email' | 'message'} ContactField
 * @typedef {Object} ContactData
 * @property {string} name
 * @property {string} email
 * @property {string} message
 * @property {string} [error]
 * @property {Partial<Record<ContactField, string>>} [fieldErrors]
 * @property {boolean} [success]
 * @property {string} [responseMessage]
 *
 * @typedef {Object} ContactOptions
 * @property {string} [apiKey]
 * @property {string} [projectId]
 * @property {typeof globalThis.fetch} [fetcher]
 * @property {(message: string, status?: number) => void} [log]
 */

/**
 * Validate the contact contract before calling the external delivery service.
 * Provider responses and thrown errors may contain credentials or contact data,
 * so only a static event description and HTTP status may reach the logger.
 * @param {FormData} formData
 * @param {ContactOptions} options
 * @returns {Promise<{status: number, data: ContactData}>}
 */
export async function submitContact(formData, options) {
	const sent = {
		name: '',
		email: '',
		message: '',
		success: true,
		responseMessage: 'Thanks for reaching out. Your message has been sent.'
	};
	// The form has one field people never see. Only a script fills it in, so the
	// submission is dropped, and answered as if it were sent to give nothing away.
	const trap = formData.get('website');
	if (typeof trap === 'string' && trap.trim()) return { status: 200, data: sent };

	/** @type {ContactData} */
	const values = { name: '', email: '', message: '' };
	/** @type {Partial<Record<ContactField, string>>} */
	const fieldErrors = {};
	/** @type {ContactField[]} */
	const fields = ['name', 'email', 'message'];
	const limits = { name: 120, email: 254, message: 6000 };

	for (const field of fields) {
		const entries = formData.getAll(field);
		const value = entries[0];
		if (entries.length !== 1 || typeof value !== 'string') {
			fieldErrors[field] = `Enter your ${field}.`;
			continue;
		}
		values[field] = value.trim();
		if (!values[field]) fieldErrors[field] = `Enter your ${field}.`;
		else if (values[field].length > limits[field]) {
			fieldErrors[field] = `Keep your ${field} to ${limits[field]} characters or fewer.`;
		}
	}

	if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
		fieldErrors.email = 'Enter a valid email address, such as you@example.com.';
	}
	if (Object.keys(fieldErrors).length > 0) {
		return {
			status: 400,
			data: { ...values, error: 'Please check the highlighted fields.', fieldErrors }
		};
	}

	if (!options.apiKey?.trim() || !options.projectId?.trim()) {
		return {
			status: 503,
			data: {
				...values,
				error:
					'The contact form is temporarily unavailable. Please email contact@kunalbans.al instead.'
			}
		};
	}

	const fetcher = options.fetcher ?? globalThis.fetch;
	const log = options.log ?? console.error;
	const deliveryError = {
		...values,
		error: 'Your message could not be sent. Please try again, or email contact@kunalbans.al.'
	};
	try {
		const response = await fetcher('https://todoist.com/api/v1/tasks', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${options.apiKey}`
			},
			body: JSON.stringify({
				content: `New contact form submission from: ${values.name} (${values.email})`,
				description: `Message: ${values.message}`,
				project_id: options.projectId
			}),
			signal: AbortSignal.timeout(10000)
		});
		if (!response.ok) {
			log('Contact message delivery failed.', response.status);
			return { status: 502, data: deliveryError };
		}
		return { status: 200, data: sent };
	} catch {
		log('Contact message delivery could not reach the provider.');
		return { status: 502, data: deliveryError };
	}
}
