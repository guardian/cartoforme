import { palette as visuals } from '@guardian/interactive-style-library/visuals/colors';
import type { SymbolLayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import { palette, theme, type Palette, type TokenShape } from '#core';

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

const p = palette({
	// These colours aren't in, nor are close to, any of the colours in our brand palette.
	// But we want them in our maps, so we name them here as "official" palette colours.
	'map.blue': '#3b8bb6',
	'map.teal': '#96c7ba',
	'map.taupe': '#dddad4',

	'gray.0': '#f9f9f9',
	'gray.1': visuals.gray[1],
	'gray.2': visuals.gray[2],
	'gray.3': visuals.gray[3],
	'gray.4': visuals.gray[4],
	'gray.5': visuals.gray[5],
	'gray.6': visuals.gray[6],
	'gray.7': visuals.gray[7],
	'gray.8': visuals.gray[8],
	'gray.9': '#121212',

	'red.1': visuals.red[1],
	'red.2': visuals.red[2],
	'red.3': visuals.red[3],
	'red.4': visuals.red[4],
	'red.5': visuals.red[5],
	'red.6': visuals.red[6],
	'red.7': visuals.red[7],
	'red.8': visuals.red[8],

	'blue.1': visuals.blue[1],
	'blue.2': visuals.blue[2],
	'blue.3': visuals.blue[3],
	'blue.4': visuals.blue[4],
	'blue.5': visuals.blue[5],
	'blue.6': visuals.blue[6],
	'blue.7': visuals.blue[7],
	'blue.8': visuals.blue[8],

	'purple.1': visuals.purple[1],
	'purple.2': visuals.purple[2],
	'purple.3': visuals.purple[3],
	'purple.4': visuals.purple[4],
	'purple.5': visuals.purple[5],
	'purple.6': visuals.purple[6],
	'purple.7': visuals.purple[7],
	'purple.8': visuals.purple[8],

	'green.1': visuals.green[1],
	'green.2': visuals.green[2],
	'green.3': visuals.green[3],
	'green.4': visuals.green[4],
	'green.5': visuals.green[5],
	'green.6': visuals.green[6],
	'green.7': visuals.green[7],
	'green.8': visuals.green[8],

	'orange.1': visuals.orange[1],
	'orange.2': visuals.orange[2],
	'orange.3': visuals.orange[3],
	'orange.4': visuals.orange[4],
	'orange.5': visuals.orange[5],
	'orange.6': visuals.orange[6],
	'orange.7': visuals.orange[7],
	'orange.8': visuals.orange[8],

	'brown.1': visuals.brown[1],
	'brown.2': visuals.brown[2],
	'brown.3': visuals.brown[3],
	'brown.4': visuals.brown[4],
	'brown.5': visuals.brown[5],
	'brown.6': visuals.brown[6],
	'brown.7': visuals.brown[7],
	'brown.8': visuals.brown[8],

	'turquoise.1': visuals.turquoise[1],
	'turquoise.2': visuals.turquoise[2],
	'turquoise.3': visuals.turquoise[3],
	'turquoise.4': visuals.turquoise[4],
	'turquoise.5': visuals.turquoise[5],
	'turquoise.6': visuals.turquoise[6],
	'turquoise.7': visuals.turquoise[7],
	'turquoise.8': visuals.turquoise[8],

	'yellow.1': visuals.yellow[1],
	'yellow.2': visuals.yellow[2],
	'yellow.3': visuals.yellow[3],
	'yellow.4': visuals.yellow[4],
	'yellow.5': visuals.yellow[5],
	'yellow.6': visuals.yellow[6],
	'yellow.7': visuals.yellow[7],
	'yellow.8': visuals.yellow[8],
} satisfies Palette);

const tokens = {
	palette: p,

	colors: {
		halo: p('gray.0'),

		background: p('gray.0'),
		'landuse.residential.fill': p('gray.0', { lightness: -0.015 }),
		'pedestrian.fill': p('gray.0'),
		'pedestrian.stroke': p('gray.5'),
		'ice.fill': '#ffffff',
		'mountain.shade.fill': p('gray.4', { lightness: -0.02 }),
		'grass.fill': p('green.1', { chroma: -0.02 }),
		'wood.fill': p('green.1', { lightness: -0.03 }),
		'park.fill': p('map.teal'),

		'country.fill': p('gray.0'),
		'country.fill.subject': p('gray.0', { lightness: -0.02 }),

		'building.fill': p('gray.0', { lightness: -0.025 }),
		'building.stroke': p('gray.2', { lightness: 0.025 }),
		'building.extruded.fill': p('map.taupe'),

		'water.fill': p('map.blue', { lightness: 0.33, chroma: -0.08 }),
		'water.stroke': p('map.blue', { lightness: 0.26, chroma: -0.06 }),
		'water.label': p('map.blue'),
		'waterway.line': p('map.blue', { lightness: 0.3, chroma: -0.075 }),
		'waterway.line.highlight': p('map.blue'),

		'road.fill': p('gray.1', { lightness: -0.03 }),
		'road.fill.highlight': p('red.5'),
		'road.casing': p('gray.2', { lightness: -0.025 }),
		'rail.line': p('gray.2'),
		'bridge.casing': p('gray.4', { lightness: -0.02 }),
		'aeroway.fill': p('gray.0', { lightness: -0.025 }),
		'aeroway.stroke': p('gray.2', { lightness: 0.025 }),

		'boundary.state.line': p('gray.1', { lightness: -0.03 }),
		'boundary.country.line': p('gray.4', { lightness: -0.02 }),

		'place.label': p('gray.5'),
		'place.label.subject': p('gray.9'),

		'highlight.red.fill': p('red.1'),
		'highlight.red.line': p('red.5'),

		'highlight.turquoise.fill': p('turquoise.1'),
		'highlight.turquoise.line': p('turquoise.4', {
			lightness: -0.09,
			chroma: -0.015,
		}),
		'highlight.solidRed.fill': p('red.5'),
		'highlight.solidRed.line': '#ffffff',

		'callout.dot.fill': p('red.5'),
		'callout.dot.stroke': '#ffffff',
		'callout.text': p('gray.9'),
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
} satisfies TokenShape;

declare module '@guardian/cartoforme/core' {
	interface Register {
		tokens: typeof tokens;
	}
}

export const light = theme(tokens);

export const themes = { light };
