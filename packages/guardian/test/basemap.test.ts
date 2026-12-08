import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { group, maplibre, type Renderable } from '#core';
import * as designs from '#guardian/designs';
import { basemap } from '#guardian/interactives';
import { light } from '#guardian/theme';
import type { Emphasis } from '#guardian/tools';

interface Unbound {
	id(id: string): { source(name: string, sourceLayer: string): Renderable };
	redesign(
		fn: (args: { tools: { emphasis?: Emphasis<string> } }) => unknown,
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
			return ['none', 'subject', 'highlight'].map((level) => {
				const id = level === 'none' ? name : `${name}-${level}`;
				const plate = design.redesign(({ tools }) =>
					tools.emphasis?.levels.includes(level)
						? tools.emphasis(level)
						: undefined,
				);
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
test('the roads draw all their casings below all their fills', () => {
	const names = basemap
		.pick('transport.road')
		.render(light)
		.map(({ id }) => id.split('-').at(-1));

	expect(names.indexOf('fill')).toBeGreaterThan(0);
	expect(names.lastIndexOf('casing')).toBeLessThan(names.indexOf('fill'));
});
