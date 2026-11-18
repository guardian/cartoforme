// Steps measure darkness: (1 - HSL lightness) × 1000, rounded to the nearest 10.
const hexes = {
	white: '#ffffff',

	/** #fafafa */ 'gray.20': '#fafafa',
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
} as const satisfies Record<string, `#${string}`>;

/**
 * Returns the hex value of a palette colour. Palette colours are the same in all themes.
 *
 * A key is a hue and a step. The step is the darkness, from 0 (white) to 1000 (black).
 * Use `color` for the role of a colour on the map. Use `palette` only for colours that have no role.
 *
 * @example
 * palette('gray.450') // '#8c8c8c'
 */
export function palette<K extends PaletteKey>(key: K): PaletteHex<K> {
	return hexes[key];
}

export type PaletteKey = keyof Palette;

export type PaletteHex<K extends PaletteKey> = Palette[K];

// Hovers show the name of an interface, but they show each key of a type alias.
interface Palette extends PaletteTable {}

type PaletteTable = typeof hexes;
