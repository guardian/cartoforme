import { expect, test } from 'vitest';
import { group, theme } from '#core';
import { basemap, landPedestrian } from '#guardian/interactives';
import { light } from '#guardian/theme';

test('a theme extends without changing the original, and checks its tokens when it is made', () => {
	const red = light.extend({
		colors: { background: light.palette('red.5') },
	});
	expect(red.color('background')).toBe(light.palette('red.5'));
	expect(light.color('background')).not.toBe(light.palette('red.5'));

	expect(() =>
		theme({
			...light.spec,
			colors: { ...light.spec.colors, halo: 'gray.999' },
		}),
	).toThrow('"halo" is "gray.999", which is not a colour');
});

test('a colour mixes toward another colour', () => {
	expect(light.color('road.fill', { mix: ['background', 1] })).toBe(
		light.color('background'),
	);
	expect(light.palette('red.5', { mix: ['gray.0', 1] })).toBe(
		light.palette('gray.0'),
	);
});

test('a change applies the lightness, chroma and hue, then mix, then opacity', () => {
	expect(
		light.color('road.fill', {
			lightness: -0.1,
			mix: ['background', 1],
			opacity: 0.5,
		}),
	).toBe(light.color('background', { opacity: 0.5 }));
});

test('the palette of a theme gives the colours its roles were written with', () => {
	expect(light.palette('gray.0', { lightness: -0.015 })).toBe(
		light.color('landuse.residential.fill'),
	);
});

test('the theme of the render reaches every plate', () => {
	const night = light.extend({ colors: { background: '#101010' } });
	const [background] = group({ map: basemap }).render(night);

	expect(background).toMatchObject({
		id: 'background',
		paint: { 'background-color': '#101010' },
	});

	const plate = landPedestrian.theme({
		colors: { 'pedestrian.fill': '#101010' },
	});
	expect(plate.render(light)[0]).toMatchObject({
		paint: { 'fill-color': '#101010' },
	});
});
