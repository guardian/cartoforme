import { layer } from 'cartoforme-core';
import { test } from 'vitest';
import { basemap } from '../src/protomaps';

const raw = layer({ id: 'raw', type: 'background' });

test('paths are checked at any depth', () => {
	basemap.edit('labels.places.town', (plate) =>
		plate.filter((f) => f.kind('city')),
	);
	// @ts-expect-error no such child
	basemap.edit('labels.nope', (child) => child);
});

test('omit and pick check their paths', () => {
	basemap.omit('labels.places.town');
	basemap.pick('roads.path', 'labels');
	// @ts-expect-error no such child
	basemap.omit('labels.nope');
	// @ts-expect-error no such child
	basemap.pick('nope');
});

test('edit gives the child at its path', () => {
	basemap.edit('roads.path', () => raw);
	basemap.edit('labels.places', (places) => places.omit('town'));
	// @ts-expect-error a plate has no `omit`
	basemap.edit('roads.path', (plate) => plate.omit('x'));
});

test('the filter methods follow the source layer', () => {
	basemap.edit('labels.places.town', (plate) => {
		// @ts-expect-error `places` has no `polygon` method
		return plate.filter((f) => f.polygon());
	});
});

test('group redesign only accepts the layers of its plates', () => {
	basemap.redesign(({ layer }) => layer.name === 'casing' && undefined);
	// @ts-expect-error no plate has this layer
	basemap.redesign(({ layer }) => layer.name === 'nonsense' && undefined);
});
