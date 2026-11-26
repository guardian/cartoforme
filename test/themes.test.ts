import { expect, test } from 'vitest';
import { theme } from '../src/core';
import { light } from '../template/guardian/theme';

test('a colour role gives its palette colour, with the opacity after the slash', () => {
	expect(light.color('land.fill')).toBe('#f8f8f8');
	expect(light.color('bridge.casing')).toBe('rgba(140, 140, 140, 0.625)');
});

test('extend changes a copy, and can use the palette keys that it adds', () => {
	const dark = light.extend({
		palette: { 'brand.500': '#c70000' },
		colors: { 'land.fill': 'brand.500' },
		faces: { sans: { letterSpacing: 0 } },
	});
	expect(dark.color('land.fill')).toBe('#c70000');
	expect(dark.face('sans.bold')).toEqual({
		font: 'Gdn Text Sans TS3Bold',
		letterSpacing: 0,
	});
	expect(light.color('land.fill')).toBe('#f8f8f8');
});

test('a theme checks its colours when it is made', () => {
	expect(() =>
		theme({
			...light.spec,
			colors: { ...light.spec.colors, halo: 'gray.999' },
		}),
	).toThrow('"halo" uses "gray.999"');
});
