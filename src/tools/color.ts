import { mapOutputs, type ColorKey, type Value } from '../core';
import type { Guardian, GuardianTheme as Theme } from '../themes';

/** A colour role, or a colour that is the same in all themes. */
export type Color =
	| ColorKey<Guardian>
	| `#${string}`
	| `rgb${string}`
	| `hsl${string}`;

const isRaw = (value: string) =>
	value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl');

/** Each colour role at an output becomes its colour in the theme. */
export const colorOf = (theme: Theme, value: Value<Color>) =>
	mapOutputs(value, (v) =>
		typeof v === 'string' && !isRaw(v)
			? theme.color(v as ColorKey<Guardian>)
			: v,
	);
