import { test } from 'vitest';
import { basemap, layer as protomaps_layer } from '#guardian/interactives';
import { light } from '#guardian/theme';

// Without the `Register` augmentation, every key is a string and these errors go away.
test('token keys come from the registered tokens', () => {
	light.color('road.fill');
	// @ts-expect-error no such colour
	light.color('road.nope');
	// @ts-expect-error a role mixes toward a role
	light.color('road.fill', { mix: ['red.5', 0.5] });
	// @ts-expect-error a theme cannot add a colour role
	light.with({ colors: { 'new.role': 'white' } });

	light.palette('red.5', { mix: ['gray.0', 0.5] });
	// @ts-expect-error no such palette colour
	light.palette('red.9');
	// @ts-expect-error a palette colour mixes toward a palette colour
	light.palette('red.5', { mix: ['background', 0.5] });
	// @ts-expect-error a theme cannot change the palette
	light.with({ palette: { 'red.5': '#000000' } });
});

test('group paths, filters and layer names are checked', () => {
	basemap.edit('label.place.town', (plate) =>
		plate.filter((f) => f.kind('city')),
	);
	// @ts-expect-error no such child
	basemap.pick('label.nope');
	// @ts-expect-error a plate has no `omit`
	basemap.edit('transport.road.path', (plate) => plate.omit('x'));

	basemap.edit('label.place.town', (plate) =>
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

test('a plate has only the emphasis of its design', () => {
	basemap.edit('transport.road.motorway', (plate) =>
		plate.redesign(({ tools }) => tools.emphasis('highlight')),
	);
	basemap.edit('label.place.town', (plate) =>
		plate.redesign(({ tools }) => tools.emphasis('subject')),
	);
	basemap.edit('label.place.town', (plate) =>
		// @ts-expect-error a place label has no highlight
		plate.redesign(({ tools }) => tools.emphasis('highlight')),
	);
});
