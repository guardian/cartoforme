import { test } from 'vitest';
import { design, layer } from '#core';
import { basemap, layer as protomaps_layer } from '#guardian/interactives';
import { light } from '#guardian/theme';

// Without the `Register` augmentation, every key is a string and these errors go away.
test('token keys come from the spec', () => {
	light.color('road.fill');
	// @ts-expect-error no such colour
	light.color('road.nope');
	light.color('road.fill', { fainter: 0.5 });
	light.color('road.fill', { stronger: 0.25 });
	light.color('road.fill', { opacity: 0.625 });
	// @ts-expect-error a role changes in one way only
	light.color('road.fill', { fainter: 0.5, opacity: 0.5 });
	// @ts-expect-error a change goes after the role
	light.color('road.fill~~');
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

test('a protomaps layer checks its source layer and its filter', () => {
	protomaps_layer({
		id: 'a',
		type: 'fill',
		'source-layer': 'earth',
		filter: (f) => f.polygon(),
	});
	// With a theme function, TypeScript cannot infer the source layer in time, so it is given.
	protomaps_layer<'places'>(({ color }) => ({
		id: 'b',
		type: 'fill',
		'source-layer': 'places',
		filter: (f) => f.kind('locality'),
		paint: { 'fill-color': color('background') },
	}));
	protomaps_layer({
		id: 'c',
		type: 'fill',
		'source-layer': 'earth',
		// @ts-expect-error `earth` has no `kind` method
		filter: (f) => f.kind('earth'),
	});
	// @ts-expect-error no such source layer
	protomaps_layer({ id: 'd', type: 'fill', 'source-layer': 'nope' });
});
