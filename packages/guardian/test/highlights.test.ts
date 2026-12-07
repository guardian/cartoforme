import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { maplibre, source } from '#core';
import { highlights } from '#guardian/designs/public';
import { basemap } from '#guardian/interactives';
import { light } from '#guardian/theme';

test('a consumer highlights their own areas on the basemap', () => {
	const areas = source('areas', {
		type: 'geojson',
		data: { type: 'FeatureCollection', features: [] },
	});
	const styles = ['red', 'turquoise', 'solidRed'] as const;
	const plates = styles.map((name) => [
		name,
		highlights.area
			.id(name)
			.source(areas)
			.redesign(({ tools }) => tools.area[name]()),
	]);

	const callout = highlights.callout
		.id('callout')
		.source(areas)
		.redesign(({ tools }) => tools.callout.side('left'));

	const map = basemap
		.insert({ after: 'water' }, Object.fromEntries(plates))
		.insert({ after: 'labels' }, { callout });

	expect(validateStyleMin(maplibre.style(map, light))).toEqual([]);
});
