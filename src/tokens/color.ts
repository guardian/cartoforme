import { palette, type PaletteHex, type PaletteKey } from './palette';
import { currentTheme, type Theme } from './theme';

const light = {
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
} as const satisfies Record<string, ColorValue>;

const tables = { light } as const satisfies Record<
	Theme['mode'],
	Record<ColorKey, ColorValue>
>;

/**
 * Returns the colour of a map role in the current theme, as a hex or `rgba()` string.
 *
 * @example
 * color('road.fill') // '#dcdcdc'
 * color('bridge.casing') // 'rgba(140, 140, 140, 0.625)'
 */
export function color<K extends ColorKey>(
	key: K,
	theme?: Partial<Theme>,
): ColorOf<K>;
export function color(key: ColorKey, theme?: Partial<Theme>): string {
	const resolved = currentTheme(theme);
	const value: ColorValue = tables[resolved.mode][key];
	const [base, percent] = value.split('/');

	// The ColorValue type makes sure that the part before the slash is a palette key.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	const hex = palette(base as PaletteKey);

	if (percent === undefined) {
		return hex;
	}

	const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
	return `rgba(${r}, ${g}, ${b}, ${Number(percent) / 100})`;
}

export type ColorKey = keyof Colors;

// Hovers show the name of an interface, but they show each key of a type alias.
interface Colors extends ColorTable {}

type ColorTable = typeof light;

// The value of K in every theme. A colour with an opacity is a plain string.
export type ColorOf<K extends ColorKey> = Resolve<
	(typeof tables)[Theme['mode']][K]
>;

// A palette key, with an optional opacity in percent after a slash: 'gray.450/62.5'.
type ColorValue = PaletteKey | `${PaletteKey}/${number}`;

type Resolve<V> = V extends PaletteKey ? PaletteHex<V> : string;
