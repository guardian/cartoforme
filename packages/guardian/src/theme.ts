import type { SymbolLayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import { theme, type SpecShape } from 'cartoforme-core';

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
	// Steps measure darkness: (1 - HSL lightness) × 1000, rounded to the nearest 10.
	palette: {
		white: '#ffffff',
		'gray.20': '#fafafa',
		'gray.30': '#f8f8f8',
		'gray.50': '#f2f2f2',
		'gray.70': '#ededed',
		'gray.100': '#e6e6e6',
		'gray.110': '#e2e2e2',
		'gray.140': '#dcdcdc',
		'gray.180': '#d0d0d0',
		'gray.220': '#c8c8c8',
		'gray.250': '#c0c0c0',
		'gray.270': '#bbbbbb',
		'gray.440': '#909090',
		'gray.450': '#8c8c8c',
		'gray.500': '#808080',
		'gray.560': '#707070',
		'gray.930': '#121212',
		'blue.90': '#dbebf7',
		'blue.200': '#aed6ea',
		'blue.530': '#3b8bb6',
		'green.100': '#dcefde',
		'green.150': '#cbe4ce',
		'green.320': '#96c7ba',
		'taupe.150': '#dddad4',
		'taupe.480': '#908b78',
	},

	colors: {
		halo: 'gray.20',

		'land.fill': 'gray.30',
		'landuse.residential.fill': 'gray.50',
		'pedestrian.fill': 'gray.30',
		'pedestrian.stroke': 'gray.450/62.5',
		'ice.fill': 'white',
		'mountain.cap.fill': 'white',
		'mountain.shade.fill': 'gray.440',
		'grass.fill': 'green.100',
		'wood.fill': 'green.150',
		'park.fill': 'green.320',

		'building.fill': 'gray.50',
		'building.stroke': 'gray.180',
		'building.extruded.fill': 'taupe.150',

		'water.fill': 'blue.90',
		'water.stroke': 'blue.200',
		'water.label': 'blue.530',

		'road.fill': 'gray.140',
		'road.casing': 'gray.250',
		'road.major.fill': 'gray.180',
		'road.major.casing': 'gray.270',
		'road.tunnel.fill': 'gray.110',
		'path.fill': 'gray.100',
		'rail.line': 'gray.220',
		'bridge.casing': 'gray.450/62.5',
		'aeroway.fill': 'gray.70',
		'aeroway.stroke': 'gray.220',

		'boundary.state.line': 'gray.220',
		'boundary.country.line': 'gray.500',
		'boundary.country.casing': 'white',

		'place.label': 'gray.560',
		'place.label.strong': 'gray.930',
	},

	faces: {
		sans: {
			letterSpacing: 0.05,
			weights: {
				regular: 'Gdn Text Sans TS3Regular',
				bold: 'Gdn Text Sans TS3Bold',
				italic: 'Gdn Text Sans TS3Regular It',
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
		sprites: { guardian: 'https://tiles.dwcdn.net/sprites/dwsprites' },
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
