// Publish the two editions as static assets. They also work in a clean build
// on a host without a browser. Regenerate with yarn resume before publishing edits.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import { site } from '../src/lib/site.js';
import {
	sideProjects,
	cloudMigration,
	experience,
	localRecorder,
	medopticCart,
	platformMigration,
	videoPipelines
} from '../src/lib/data/experience.js';

const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false } });
try {
	await server.listen();
	const browser = await chromium.launch();
	try {
		const page = await browser.newPage({ reducedMotion: 'reduce' });
		await page.emulateMedia({ media: 'print' });
		await page.goto(new URL('/experience', server.resolvedUrls.local[0]).href, {
			waitUntil: 'networkidle'
		});
		await page.evaluate(() => {
			document.title = 'Kunal Bansal — Résumé';
			return document.fonts.ready;
		});
		const sheets = page.locator('.resume-sheet:visible');
		assert.equal(await sheets.count(), 2, 'Expected two print sheets');
		const profile = (await sheets.first().innerText()).replace(/\s+/g, ' ');
		const order = [
			site.name,
			site.email,
			'Experience',
			experience[0].displayName,
			experience[0].roles[0].title,
			localRecorder,
			'Side Projects',
			...sideProjects.map((p) => p.name)
		];
		let last = -1;
		for (const label of order) {
			const position = profile.indexOf(label, last + 1);
			assert.ok(position > last, 'Missing or misplaced on page one: ' + label);
			last = position;
		}
		const text = (await sheets.allInnerTexts()).join(' ').replace(/\s+/g, ' ');
		for (const role of experience[0].roles) {
			assert.ok(text.includes(role.title), role.title);
			assert.ok(text.includes(role.period.replace(' - ', ' – ')), role.period);
		}
		assert.ok(text.includes('Part-time since Oct 2025'));
		for (const outcome of [
			'99.9% uptime',
			'three U.S. patents',
			'over $2.5 million',
			'editable designs and working previews',
			'On the physical device'
		]) {
			assert.ok(profile.includes(outcome), outcome);
		}
		for (const section of ['Granted patents', 'Education', 'Technical skills'])
			assert.ok(text.includes(section), section);
		assert.doesNotMatch(text, /AmericanMG|Enkra|Granted patents as co-inventor/i);
		for (const credit of [
			medopticCart,
			localRecorder,
			videoPipelines,
			platformMigration,
			cloudMigration
		]) {
			assert.ok(text.includes(credit), `Missing contribution in print layout: ${credit}`);
		}

		const editions = [
			{ name: 'resume', format: 'Letter', width: 816, height: 1056 },
			{ name: 'resume-a4', format: 'A4', width: 794, height: 1123 }
		];
		for (const { name, format, width, height } of editions) {
			await page.setViewportSize({ width, height });
			await page.addStyleTag({
				content: `
				@page resume {size: ${format}; margin: 0}
				.resume .resume-sheet {min-height: ${height - 5}px}
			`
			});
			for (const sheet of await sheets.all()) {
				const fits = await sheet.evaluate(
					(el) => el.scrollWidth <= el.clientWidth && el.scrollHeight <= innerHeight
				);
				assert.ok(fits, `${await sheet.getAttribute('aria-label')} exceeds a ${format} sheet`);
			}
			const pdf = await page.pdf({ format, preferCSSPageSize: true, tagged: true });
			assert.equal(
				pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length,
				2,
				`Expected two ${format} pages`
			);
			await writeFile(`static/${name}.pdf`, pdf);
			console.log(`Built /${name}.pdf`);
		}
	} finally {
		await browser.close();
	}
} finally {
	await server.close();
}
