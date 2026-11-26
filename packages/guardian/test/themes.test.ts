import { group, theme } from 'cartoforme-core';
import { expect, test } from 'vitest';
import { basemap } from '../src/protomaps';
import { light } from '../src/theme';

test('a theme resolves its tokens, and checks them when it is made', () => {
	expect(light.color('land.fill')).toBe('#f8f8f8');
	expect(light.color('bridge.casing')).toBe('rgba(140, 140, 140, 0.625)');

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

	expect(() =>
		theme({
			...light.spec,
			colors: { ...light.spec.colors, halo: 'gray.999' },
		}),
	).toThrow('"halo" uses "gray.999"');
});

test('the theme of the render reaches every plate', () => {
	const night = light.extend({ colors: { 'land.fill': '#101010' } });
	const [background] = group({ map: basemap }).render(night);

	expect(background).toMatchObject({
		id: 'background',
		paint: { 'background-color': '#101010' },
	});
});
