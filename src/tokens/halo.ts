import type { LayerPart } from '../core';
import { color, type ColorOf } from './color';
import { currentTheme, type Theme } from './theme';

const widths = { thin: 1, medium: 1.4, thick: 2 } as const;

/**
 * Returns the halo paint properties of a text label. The halo has the `halo` colour.
 *
 * Widths (px): `thin` 1, `medium` 1.4, `thick` 2. The width is `medium` by default.
 *
 * @example
 * layer(
 *   font('sans'),
 *   halo('thick'),
 *   { id: 'labels', type: 'symbol', ... }
 * )
 *
 * @see https://maplibre.org/maplibre-style-spec/layers/#text-halo-width
 */
export function halo<K extends HaloKey = 'medium'>(
	key?: K,
	theme?: Partial<Theme>,
): HaloOf<K>;
export function halo(
	key: HaloKey = 'medium',
	theme?: Partial<Theme>,
): LayerPart<'symbol'> {
	const resolved = currentTheme(theme);

	return {
		paint: {
			'text-halo-color': color('halo', resolved),
			'text-halo-width': widths[key],
			'text-halo-blur': 1,
		},
	};
}

export type HaloKey = keyof Halos;

export type HaloOf<K extends HaloKey> = Halos[K];

// Hovers show the name of an interface, but they show each key of a type alias.
interface Halos extends HaloTable {}

// The colour is a parameter, so that hovers show its value and not `ColorOf<'halo'>`.
type HaloTable<Color = ColorOf<'halo'>> = {
	[K in keyof typeof widths]: {
		paint: {
			'text-halo-color': Color;
			'text-halo-width': (typeof widths)[K];
			'text-halo-blur': 1;
		};
	};
};
