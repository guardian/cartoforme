import { mapOutputs, type Value } from '../core';
import type { ColorKey, Theme } from '../themes';

/** A colour role, or a colour that is the same in all themes. */
export type Color = ColorKey | `#${string}` | `rgb${string}` | `hsl${string}`;

const isRaw = (value: string) =>
	value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl');

/** Each colour role at an output becomes its colour in the theme. */
export const colorOf = (theme: Theme, value: Value<Color>) =>
	mapOutputs(value, (v) =>
		typeof v === 'string' && !isRaw(v) ? theme.color(v as ColorKey) : v,
	);
