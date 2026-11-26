import {
	isRawColor,
	mapOutputs,
	type ColorKey,
	type Value,
} from '../../../src/core';
import type { Guardian, GuardianTheme as Theme } from '../theme';

/** A colour role, or a colour that is the same in all themes. */
export type Color =
	| ColorKey<Guardian>
	| `#${string}`
	| `rgb${string}`
	| `hsl${string}`;

/** Each colour role at an output becomes its colour in the theme. */
export const colorOf = (theme: Theme, value: Value<Color>) =>
	mapOutputs(value, (v) =>
		typeof v === 'string' && !isRawColor(v)
			? theme.color(v as ColorKey<Guardian>)
			: v,
	);
