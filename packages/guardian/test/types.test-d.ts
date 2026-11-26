import { design, layer } from 'cartoforme-core';
import { test } from 'vitest';
import { basemap } from '../src/protomaps';
import { light } from '../src/theme';

// Without the `Register` augmentation, every key is a string and these errors go away.
test('token keys come from the spec', () => {
	light.color('road.fill');
	// @ts-expect-error no such colour
	light.color('road.nope');
	light.face('sans.bold');
	// @ts-expect-error headline has no italic
	light.face('headline.italic');
	// @ts-expect-error a theme cannot add a colour role
	light.extend({ colors: { 'new.role': 'white' } });

	design({}, ({ theme: { color } }) => {
		// @ts-expect-error no such colour
		color('land.nope');
		return { type: 'fill' };
	});
});

test('group paths, filters and layer names are checked', () => {
	basemap.edit('labels.places.town', (plate) =>
		plate.filter((f) => f.kind('city')),
	);
	// @ts-expect-error no such child
	basemap.pick('labels.nope');
	// @ts-expect-error a plate has no `omit`
	basemap.edit('roads.path', (plate) => plate.omit('x'));
	basemap.edit('roads.path', () => layer({ id: 'raw', type: 'background' }));

	basemap.edit('labels.places.town', (plate) =>
		// @ts-expect-error `places` has no `polygon` method
		plate.filter((f) => f.polygon()),
	);

	basemap.redesign(({ layer }) => layer.name === 'casing' && undefined);
	// @ts-expect-error no plate has this layer
	basemap.redesign(({ layer }) => layer.name === 'nonsense' && undefined);
});
