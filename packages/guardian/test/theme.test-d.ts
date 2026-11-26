import { design, tool } from 'cartoforme-core';
import { test } from 'vitest';
import { basemap } from '../src/protomaps';
import { light } from '../src/theme';

test('keys come from the theme value', () => {
	light.color('road.fill');
	// @ts-expect-error no such colour
	light.color('road.nope');
	light.face('sans.bold');
	light.face('headline');
	// @ts-expect-error headline has no italic
	light.face('headline.italic');
	// @ts-expect-error no such size
	light.size('xxl');
	light.extend({ colors: { 'land.fill': 'white' }, sizes: { sm: 10 } });
	// @ts-expect-error a theme cannot add a colour role
	light.extend({ colors: { 'new.role': 'white' } });
	// @ts-expect-error a weight the family does not have
	light.extend({ faces: { headline: { weights: { italic: 'x' } } } });
});

test('callbacks are typed by the theme', () => {
	design({}, ({ theme: { color } }) => {
		color('land.fill');
		// @ts-expect-error no such colour
		color('land.nope');
		return { type: 'fill' };
	});
	tool({
		x:
			() =>
			({ theme }) => {
				theme.color('halo');
				// @ts-expect-error no such colour
				theme.color('nope');
				return undefined;
			},
	});
	basemap.edit('roads.path', (plate) =>
		plate.redesign(({ theme }) => {
			// @ts-expect-error no such size
			theme.size('nope');
			return undefined;
		}),
	);
});
