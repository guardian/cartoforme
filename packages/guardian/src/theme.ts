import type { SymbolLayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import { theme, type SpecShape } from '#core';

export interface Options {
	/**
	 * The text of every label.
	 */
	textField: NonNullable<
		NonNullable<SymbolLayerSpecification['layout']>['text-field']
	>;

	/**
	 * When `false`, each ramp of `visibility.opacity` becomes its highest value.
	 */
	fade: boolean;
}

const options: Options = { textField: ['get', 'name'], fade: true };

const spec = {
	palette: {
		'gray.0': '#f9f9f9',
		'gray.1': '#e7e7e7',
		'gray.2': '#c8c8c8',
		'gray.3': '#a1a1a1',
		'gray.4': '#848484',
		'gray.5': '#707070',
		'gray.6': '#606060',
		'gray.7': '#494949',
		'gray.8': '#333333',
		'gray.9': '#121212',

		'map.blue': '#3b8bb6',
		'map.green': '#E0F1E1',
		'map.teal': '#96c7ba',
		'map.taupe': '#dddad4',
		'map.red': '#c70000',
		'map.red.tint': '#ffdbd4',
		'map.turquoise': '#18968e',
		'map.turquoise.tint': '#d9f2ef',
	},

	colors: {
		halo: 'gray.0',

		background: 'gray.0',
		'landuse.residential.fill': 'gray.0-2',
		'pedestrian.fill': 'gray.0',
		'pedestrian.stroke': 'gray.5',
		'ice.fill': '#ffffff',
		'mountain.shade.fill': 'gray.4-2',
		'grass.fill': 'map.green',
		'wood.fill': 'map.green-5',
		'park.fill': 'map.teal',

		'country.fill': 'gray.0',
		'country.fill.subject': 'gray.0-2.4',

		'building.fill': 'gray.0-3',
		'building.stroke': 'gray.2+3',
		'building.extruded.fill': 'map.taupe',

		'water.fill': 'map.blue+44',
		'water.stroke': 'map.blue+35',
		'water.label': 'map.blue',
		'waterway.line': 'map.blue+35',
		'waterway.line.highlight': 'map.blue',

		'road.fill': 'gray.1-4',
		'road.fill.highlight': 'map.red',
		'road.casing': 'gray.2-3',
		'rail.line': 'gray.2',
		'bridge.casing': 'gray.4-2',
		'aeroway.fill': 'gray.0-3',
		'aeroway.stroke': 'gray.2+3',

		'boundary.state.line': 'gray.1-4',
		'boundary.country.line': 'gray.4-2',

		'place.label': 'gray.5',
		'place.label.subject': 'gray.9',

		'highlight.red.fill': 'map.red.tint',
		'highlight.red.line': 'map.red',
		'highlight.turquoise.fill': 'map.turquoise.tint',
		'highlight.turquoise.line': 'map.turquoise',
		'highlight.solidRed.fill': 'map.red',
		'highlight.solidRed.line': '#ffffff',

		'callout.dot.fill': 'map.red',
		'callout.dot.stroke': '#ffffff',
		'callout.text': 'gray.9',
	},

	faces: {
		sans: {
			letterSpacing: 0.05,
			weights: {
				regular: 'Gdn Text Sans TS3Regular',
				bold: 'Gdn Text Sans TS3Bold',
				italic: 'Gdn Text Sans TS3Regular It',
				boldItalic: 'Gdn Text Sans TS3Bold It',
			},
		},
		headline: {
			letterSpacing: 0.06,
			weights: {
				regular: 'GH Guardian Headline Regular',
				bold: 'GH Guardian Headline Bold',
			},
		},
		egyptian: {
			letterSpacing: 0.1,
			weights: {
				regular: 'Guardian Text Egyptian Regular',
				bold: 'Guardian Text Egyptian Bold',
			},
		},
	},

	sizes: { sm: 12, md: 14, lg: 16, xl: 18 },

	options,

	resources: {
		glyphs:
			'https://interactive.guim.co.uk/maptiles/fonts/{fontstack}/{range}.pbf',
		sprites: {
			guardian:
				'https://interactive.guim.co.uk/maptiles/sprites/cartoforme/guardian',
		},
	},
} satisfies SpecShape;

// The type of the tokens is the type of `spec`, not of `light`. The type of `light` depends on it.
declare module '@guardian/cartoforme/core' {
	interface Register {
		spec: typeof spec;
	}
}

export const light = theme(spec);

export const themes = { light };
