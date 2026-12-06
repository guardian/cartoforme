import { expect, test } from 'vitest';
import { group, theme } from '#core';
import { basemap, landPedestrian } from '#guardian/interactives';
import { light } from '#guardian/theme';

test('a theme extends without changing the original, and checks its tokens when it is made', () => {
	const red = light.extend({
		palette: { 'brand.500': '#c70000' },
		colors: { background: 'brand.500' },
	});
	expect(red.color('background')).toBe('#c70000');
	expect(light.color('background')).not.toBe('#c70000');

	expect(() =>
		theme({
			...light.spec,
			colors: { ...light.spec.colors, halo: 'gray.999' },
		}),
	).toThrow('"halo" uses "gray.999"');
});

test('a fainter colour moves toward the background', () => {
	expect(light.color('road.fill', { fainter: 1 })).toBe(
		light.color('background'),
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
