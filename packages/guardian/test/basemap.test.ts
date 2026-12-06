import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { group, maplibre, type Renderable } from '#core';
import * as designs from '#guardian/designs';
import { basemap } from '#guardian/interactives';
import { light } from '#guardian/theme';

interface Unbound {
	id(id: string): { source(name: string, sourceLayer: string): Renderable };
	redesign(
		fn: (args: {
			tools: { emphasis?: Record<string, () => unknown> };
		}) => unknown,
	): Unbound;
}

// Some designs are not in the basemap, so each design is tested here, with each emphasis it has.
test('every design renders valid GL', () => {
	const plates = Object.fromEntries(
		Object.entries(designs).flatMap(([name, item]) => {
			if (!('source' in item)) {
				return [[name, item]];
			}
			// Each design has its own type. The test binds them all in the same way.
			// oxlint-disable-next-line typescript/no-unsafe-type-assertion
			const design = item as unknown as Unbound;
			return [undefined, 'subject', 'highlight'].map((method) => {
				const id = method === undefined ? name : `${name}-${method}`;
				const plate =
					method === undefined
						? design
						: design.redesign(({ tools }) => tools.emphasis?.[method]?.());
				return [id, plate.id(id).source('protomaps', 'test')];
			});
		}),
	);

	const style = maplibre.style(group(plates), light, {
		sources: {
			protomaps: { type: 'vector', url: 'https://example.com/tiles.json' },
		},
	});

	expect(validateStyleMin(style)).toEqual([]);
});

// The roads do not join at junctions if a casing draws over the fill of another road.
test('the surface roads draw all their casings below all their fills', () => {
	const names = basemap
		.pick('roads.surface')
		.render(light)
		.map(({ id }) => id.split('-').at(-1));

	expect(names.indexOf('fill')).toBeGreaterThan(0);
	expect(names.lastIndexOf('casing')).toBeLessThan(names.indexOf('fill'));
});
