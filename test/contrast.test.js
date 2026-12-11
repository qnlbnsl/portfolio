import assert from 'node:assert/strict';
import test from 'node:test';
import { blend, contrast, solveLayer, toHex } from '../src/lib/utils/contrast.js';

const near = (actual, expected, places = 2) =>
	assert.equal(actual.toFixed(places), expected.toFixed(places), `${actual} ≈ ${expected}`);

test('contrast runs from 1 for a colour on itself to 21 for black on white', () => {
	near(contrast('#000000', '#FFFFFF'), 21);
	near(contrast('#9CA3AF', '#9CA3AF'), 1);
	near(contrast('#FFFFFF', '#000000'), 21, 0);
});

test('the guide’s numbers come out of the formula', () => {
	near(contrast('#9CA3AF', '#FFFFFF'), 2.54);
	near(contrast('#9CA3AF', '#FAF7F2'), 2.38);
	near(contrast('#F59E0B', '#FFFFFF'), 2.15);
	near(contrast('#6B7280', '#FFFFFF'), 4.83);
	near(contrast('#58606D', '#DCD9D2'), 4.5);
});

test('a translucent layer is blended before measuring', () => {
	assert.equal(blend('#000000', 0.05, '#E8E4DD'), '#DCD9D2');
	assert.equal(toHex([0, 127.6, 255]), '#0080FF');
});

test('one even white layer explains the colour the judge saw', () => {
	const [r, g, b] = solveLayer('#9CA3AF', '#B2B7BF');
	near(r, 0.222, 3);
	near(g, 0.217, 3);
	near(b, 0.2, 3);
});
