import { expect, test } from 'vitest';
import { group, theme } from '#core';
import { basemap } from '#guardian/interactives';
import { light } from '#guardian/theme';

test('a theme resolves its tokens, and checks them when it is made', () => {
	expect(light.color('background')).toBe('#f9f9f9');
	expect(light.color('wood.fill')).toBe('#cee9d0');
	expect(light.color('place.label')).toBe('#707070');
	expect(light.color('place.label.strong')).toBe('#121212');

	const dark = light.extend({
		palette: { 'brand.500': '#c70000' },
		colors: { background: 'brand.500' },
		faces: { sans: { letterSpacing: 0 } },
	});
	expect(dark.color('background')).toBe('#c70000');
	expect(dark.face('sans.bold')).toEqual({
		font: 'Gdn Text Sans TS3Bold',
		letterSpacing: 0,
	});
	expect(light.color('background')).toBe('#f9f9f9');

	expect(() =>
		theme({
			...light.spec,
			colors: { ...light.spec.colors, halo: 'gray.999' },
		}),
	).toThrow('"halo" uses "gray.999"');
});

test('a colour can change the lightness of a palette colour', () => {
	expect(light.color('road.casing')).toBe('#c0c0c0');

	const warm = light.extend({ palette: { 'gray.2': '#d0c5ba' } });
	expect(warm.color('road.casing')).toBe('#cabdb1');

	expect(() =>
		theme({
			...light.spec,
			colors: { ...light.spec.colors, halo: 'grey+48' },
		}),
	).toThrow('"halo" uses "grey"');
});

test('a role can be fainter, stronger or transparent', () => {
	const roads = light.extend({
		colors: { background: '#f9f9f9', 'road.fill': '#dcdcdc' },
	});
	expect(roads.color('road.fill', { fainter: 0.25 })).toBe('#e3e3e3');
	expect(roads.color('road.fill', { fainter: 0.5 })).toBe('#ebebeb');
	expect(roads.color('road.fill', { stronger: 0.4 })).toBe('#d0d0d0');
	expect(roads.color('road.fill', { opacity: 0.6 })).toBe(
		'rgba(220, 220, 220, 0.6)',
	);
	expect(light.color('place.label.strong', { stronger: 0.75 })).toBe('#000000');

	const night = roads.extend({ colors: { background: '#101010' } });
	expect(night.color('road.fill', { fainter: 0.5 })).toBe('#767676');

	const rgb = roads.extend({ colors: { 'road.fill': 'rgb(1, 3, 5)' } });
	expect(rgb.color('road.fill', { fainter: 0.5 })).toBe('#7d7e7f');

	const broken = light.extend({ colors: { 'road.fill': 'rgb(nope)' } });
	expect(() => broken.color('road.fill', { fainter: 0.5 })).toThrow(
		'"road.fill" is "rgb(nope)", which is not a colour',
	);
	expect(() =>
		theme({
			...light.spec,
			colors: { ...light.spec.colors, halo: 'gray.5/50' },
		}),
	).toThrow('"halo" uses "gray.5/50"');
});

test('the theme of the render reaches every plate', () => {
	const night = light.extend({ colors: { background: '#101010' } });
	const [background] = group({ map: basemap }).render(night);

	expect(background).toMatchObject({
		id: 'background',
		paint: { 'background-color': '#101010' },
	});
});
