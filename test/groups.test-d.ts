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

test('omit and pick change the paths that remain', () => {
	// @ts-expect-error omitted
	basemap.omit('labels').edit('labels.places', (child) => child);
	// @ts-expect-error not picked
	basemap.pick('roads').edit('labels', (child) => child);
	basemap.pick('labels.places.town').edit('labels', (g) => g);
});

test('edit changes the type at its path', () => {
	basemap
		.edit('roads.path', () => raw)
		// @ts-expect-error a raw layer has no filter
		.edit('roads.path', (mark) => mark.filter((f) => f));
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
