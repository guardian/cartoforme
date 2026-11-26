import {
	type ColorKey,
	type Theme,
	type Value,
	isRawColor,
	mapOutputs,
} from '../../../src/core';

/**
 * A colour role, or a colour that is the same in all themes.
 */
export type Color = ColorKey | `#${string}` | `rgb${string}` | `hsl${string}`;

/**
 * Each colour role at an output becomes its colour in the theme.
 */
export const colorOf = (theme: Theme, value: Value<Color>) =>
	mapOutputs(value, (v) =>
		typeof v === 'string' && !isRawColor(v) ? theme.color(v as ColorKey) : v,
	);
