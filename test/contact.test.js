import test from 'node:test';
import assert from 'node:assert/strict';
import { submitContact } from '../src/lib/server/contact.js';

const credentials = { apiKey: 'fixture-secret-never-log', projectId: 'fixture-project' };

function message(values = {}) {
	const form = new FormData();
	for (const [key, value] of Object.entries({
		name: '  Kunal  ',
		email: '  kunal@example.com  ',
		message: '  I would like to discuss a project.  ',
		...values
	}))
		form.set(key, value);
	return form;
}

test('delivers a trimmed message using the configured destination', async () => {
	let request;
	const result = await submitContact(message(), {
		...credentials,
		fetcher: async (url, options) => {
			request = { url, options };
			return new Response('{}', { status: 200 });
		}
	});
	assert.equal(result.status, 200);
	assert.equal(result.data.success, true);
	assert.equal(request.url, 'https://todoist.com/api/v1/tasks');
	assert.equal(request.options.headers.Authorization, 'Bearer fixture-secret-never-log');
	assert.deepEqual(JSON.parse(request.options.body), {
		content: 'New contact form submission from: Kunal (kunal@example.com)',
		description: 'Message: I would like to discuss a project.',
		project_id: 'fixture-project'
	});
});

for (const [label, values] of [
	['blank name', { name: '   ' }],
	['blank message', { message: '\n\t' }],
	['invalid email', { email: 'not-an-email' }],
	['email with whitespace inside', { email: 'some one@example.com' }],
	['oversized name', { name: 'a'.repeat(121) }],
	['oversized email', { email: 'a'.repeat(244) + '@example.com' }],
	['oversized message', { message: 'a'.repeat(6001) }]
]) {
	test(`rejects ${label} before any delivery`, async () => {
		const result = await submitContact(message(values), {
			...credentials,
			fetcher: async () => {
				assert.fail('Invalid submissions must not be delivered.');
			}
		});
		assert.equal(result.status, 400);
		assert.ok(result.data.error);
		assert.equal(result.data.success, undefined);
	});
}

test('rejects uploaded files and duplicate fields instead of coercing them into messages', async () => {
	for (const field of ['name', 'email', 'message']) {
		const form = message();
		form.set(field, new Blob(['private']), 'upload.txt');
		const result = await submitContact(form, credentials);
		assert.equal(result.status, 400);
	}
	const duplicate = message();
	duplicate.append('email', 'second@example.com');
	const result = await submitContact(duplicate, credentials);
	assert.equal(result.status, 400);
});

test('keeps entered values on a delivery failure without exposing provider secrets or private data in logs', async () => {
	const logs = [];
	const result = await submitContact(message(), {
		...credentials,
		fetcher: async () =>
			new Response('fixture-secret-never-log: Private provider error', { status: 401 }),
		log: (...args) => logs.push(args)
	});
	assert.equal(result.status, 502);
	assert.equal(result.data.name, 'Kunal');
	assert.equal(result.data.email, 'kunal@example.com');
	assert.equal(result.data.message, 'I would like to discuss a project.');
	for (const forbidden of [
		'fixture-secret-never-log',
		'Private provider error',
		'kunal@example.com',
		'I would like'
	]) {
		assert.equal(JSON.stringify(logs).includes(forbidden), false);
	}
	assert.equal(JSON.stringify(result.data).includes('Private provider error'), false);
});

test('handles a provider connection failure without reporting success or leaking its error', async () => {
	const logs = [];
	const result = await submitContact(message(), {
		...credentials,
		fetcher: async () => {
			throw new Error('fixture-secret-never-log: request failed');
		},
		log: (...args) => logs.push(args)
	});
	assert.equal(result.status, 502);
	assert.equal(result.data.success, undefined);
	assert.ok(result.data.error);
	assert.equal(JSON.stringify(logs).includes('fixture-secret-never-log'), false);
});

test('refuses delivery if either required destination setting is missing', async () => {
	for (const config of [
		{ apiKey: '', projectId: 'fixture-project' },
		{ apiKey: 'fixture-secret', projectId: '' }
	]) {
		const result = await submitContact(message(), {
			...config,
			fetcher: async () => {
				assert.fail('Unconfigured contact form must not deliver.');
			}
		});
		assert.equal(result.status, 503);
		assert.equal(result.data.success, undefined);
		assert.equal(result.data.email, 'kunal@example.com');
	}
});

test('drops a submission that fills the hidden field, without delivering or revealing it', async () => {
	const result = await submitContact(message({ website: 'https://spam.example' }), {
		...credentials,
		fetcher: async () => {
			assert.fail('A trapped submission must not be delivered.');
		}
	});
	assert.equal(result.status, 200);
	assert.equal(result.data.success, true);
	assert.equal(result.data.message, '');
});
