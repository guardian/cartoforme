import { type Value } from '../../../src/core';
import { tool } from '../theme';
import { colorOf, type Color } from './color';

export type Join = 'round' | 'miter';

export const lines = tool({
	/** A colour role, such as `'rail.line'`, or a colour. */
	color:
		(value: Value<Color>) =>
		({ type, theme }) =>
			type === 'line'
				? { paint: { 'line-color': colorOf(theme, value) } }
				: undefined,
	/** The shape of the corners and the ends of the line. */
	joins:
		(style: Join) =>
		({ type }) => {
			if (type !== 'line') {
				return undefined;
			}
			if (style === 'round') {
				return { layout: { 'line-cap': 'round', 'line-join': 'round' } };
			}
			return { layout: { 'line-cap': 'butt', 'line-join': 'miter' } };
		},
});
