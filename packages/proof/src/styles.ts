import {
	basemap as graphics,
	prepareForDatawrapper,
} from '@guardian/cartoforme/graphics';
import { basemap as interactives } from '@guardian/cartoforme/interactives';
import { maplibre } from '@guardian/cartoforme/printer/maplibre';
import { themes } from '@guardian/cartoforme/theme';
import type { StyleSpecification } from 'maplibre-gl';
import abc from './reference/abc.json';
import graphicsBaseline from './reference/graphics-baseline.json';
import graphicsOriginal from './reference/graphics-original.json';
import reuters from './reference/reuters.json';

// The JSON files are style documents, but their inferred types are too wide.
const reference = (json: unknown): StyleSpecification =>
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	json as StyleSpecification;

const proxied = (json: unknown): StyleSpecification =>
	reference(
		JSON.parse(
			JSON.stringify(json).replaceAll(
				'https://www.abc.net.au',
				`${location.origin}/abc`,
			),
		),
	);

/**
 * The styles that the selectors show. `graphics (original)` is the map style of Datawrapper that
 * the Graphics basemap was made from. `graphics (baseline)` is the Graphics basemap before the
 * colour and ramp refinements, to compare the work against.
 */
export const styles: Readonly<Record<string, StyleSpecification>> = {
	graphics: prepareForDatawrapper(maplibre.style(graphics, themes.light)),
	'graphics (baseline)': reference(graphicsBaseline),
	'graphics (original)': reference(graphicsOriginal),
	interactives: maplibre.style(interactives, themes.light),
	reuters: reference(reuters),
	abc: proxied(abc),
};
