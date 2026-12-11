#!/usr/bin/env node

/**
 * Checks that package.json still asks for the major versions this project is
 * written against. Run with `yarn check-versions`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const packageJsonPath = path.join(
	path.dirname(fileURLToPath(import.meta.url)),
	'..',
	'package.json'
);

const REQUIRED_VERSIONS = {
	svelte: '^5.0.0',
	'@sveltejs/kit': '^2.16.0',
	vite: '^6.2.5',
	mdsvex: '^0.12.3',
	typescript: '^5.0.0'
};

const major = (/** @type {string} */ range) => range.replace(/[\^~]/, '').split('.')[0];

const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
const installed = { ...packageJson.dependencies, ...packageJson.devDependencies };

const results = Object.entries(REQUIRED_VERSIONS).map(([name, required]) => {
	const found = installed[name];
	const status = !found ? 'Missing' : major(found) === major(required) ? 'OK' : 'Mismatch';
	return { Package: name, Status: status, Required: required, Installed: found ?? 'not installed' };
});

console.table(results);

if (results.some((result) => result.Status !== 'OK')) {
	console.log('\nVersion check failed. Update package.json to the required major versions.');
	process.exit(1);
}
console.log('\nAll versions match.');
