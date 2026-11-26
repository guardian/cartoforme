import { type Value } from '../../../src/core';
import { tool } from '../theme';
import { colorOf, type Color } from './color';

export const fills = tool({
	/** A colour role, such as `'water.fill'`, or a colour. */
	color:
		(value: Value<Color>) =>
		({ type, theme }) => {
			if (type === 'fill') {
				return { paint: { 'fill-color': colorOf(theme, value) } };
			}
			if (type === 'fill-extrusion') {
				return { paint: { 'fill-extrusion-color': colorOf(theme, value) } };
			}
			return undefined;
		},
});
