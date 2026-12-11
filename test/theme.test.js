import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeTheme, toggleTheme } from '../src/lib/stores/theme.js';

function browserFixture(t, { saved, dark = false, blocked = false } = {}) {
	const originals = {
		window: globalThis.window,
		document: globalThis.document,
		localStorage: globalThis.localStorage
	};
	let listener;
	const writes = [];
	const media = {
		matches: dark,
		addEventListener: (_, callback) => {
			listener = callback;
		},
		removeEventListener: () => {
			listener = undefined;
		}
	};
	globalThis.window = { matchMedia: () => media };
	globalThis.document = { documentElement: { dataset: {} } };
	globalThis.localStorage = {
		getItem: () => {
			if (blocked) throw new Error('storage disabled');
			return saved ?? null;
		},
		setItem: (key, value) => {
			if (blocked) throw new Error('storage disabled');
			writes.push([key, value]);
		}
	};
	t.after(() => {
		for (const [key, value] of Object.entries(originals)) {
			if (value === undefined) delete globalThis[key];
			else globalThis[key] = value;
		}
	});
	return {
		writes,
		change: (value) => {
			media.matches = value;
			listener?.({ matches: value });
		}
	};
}

test('follows the system until a user chooses, without persisting an automatic choice', (t) => {
	const fake = browserFixture(t, { dark: true });
	const cleanup = initializeTheme();
	assert.equal(document.documentElement.dataset.theme, 'dark');
	assert.deepEqual(fake.writes, []);
	fake.change(false);
	assert.equal(document.documentElement.dataset.theme, 'light');
	toggleTheme();
	assert.deepEqual(fake.writes, [['theme', 'dark']]);
	fake.change(false);
	assert.equal(document.documentElement.dataset.theme, 'dark');
	cleanup();
});

test('a saved user preference wins over system changes', (t) => {
	const fake = browserFixture(t, { saved: 'light', dark: true });
	const cleanup = initializeTheme();
	assert.equal(document.documentElement.dataset.theme, 'light');
	fake.change(true);
	assert.equal(document.documentElement.dataset.theme, 'light');
	cleanup();
});

test('blocked browser storage still allows an explicit theme choice', (t) => {
	const fake = browserFixture(t, { blocked: true, dark: false });
	const cleanup = initializeTheme();
	toggleTheme();
	assert.equal(document.documentElement.dataset.theme, 'dark');
	fake.change(false);
	assert.equal(document.documentElement.dataset.theme, 'dark');
	cleanup();
});
