import { test } from 'vitest';
import { basemap } from '../template/guardian/protomaps';
import { layer } from '../template/guardian/theme';

const raw = layer({ id: 'raw', type: 'background' });

test('paths are checked at any depth', () => {
	basemap.edit('labels.places.town', (mark) =>
		mark.filter((f) => f.kind('city')),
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
	// @ts-expect-error a mark has no `omit`
	basemap.edit('roads.path', (mark) => mark.omit('x'));
});

test('the filter methods follow the source layer', () => {
	basemap.edit('labels.places.town', (mark) => {
		// @ts-expect-error `places` has no `polygon` method
		return mark.filter((f) => f.polygon());
	});
});

test('group style only accepts the layers of its marks', () => {
	basemap.style(({ layer }) => layer.name === 'casing' && undefined);
	// @ts-expect-error no mark has this layer
	basemap.style(({ layer }) => layer.name === 'nonsense' && undefined);
});
