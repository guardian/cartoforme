import {
	basemap as graphics,
	prepareForDatawrapper,
} from '@guardian/cartoforme/graphics';
import { basemap as interactives } from '@guardian/cartoforme/interactives';
import { maplibre } from '@guardian/cartoforme/printer/maplibre';
import { themes } from '@guardian/cartoforme/theme';
import type { StyleSpecification } from 'maplibre-gl';
import abc from './reference/abc.json';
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
 * the Graphics basemap was made from.
 */
export const styles: Readonly<Record<string, StyleSpecification>> = {
	graphics: prepareForDatawrapper(maplibre.style(graphics, themes.light)),
	'graphics (original)': reference(graphicsOriginal),
	interactives: maplibre.style(interactives, themes.light),
	reuters: reference(reuters),
	abc: proxied(abc),
};
