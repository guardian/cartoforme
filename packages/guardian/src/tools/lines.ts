import { type Value, mapOutputs, tool } from '#core';
import { colorOf, type Color } from './color';

export type Join = 'round' | 'miter';

export const lines = tool({
	/**
	 * A colour role, such as `'rail.line'`, or a colour.
	 */
	color:
		(value: Value<Color>) =>
		({ type, theme }) =>
			type === 'line'
				? { paint: { 'line-color': colorOf(theme, value) } }
				: undefined,

	/**
	 * Multiplies the width, whatever its form.
	 */
	widen:
		(factor: number) =>
		({ type, gl }) =>
			type === 'line'
				? {
						paint: { 'line-width': scale(gl.paint['line-width'] ?? 1, factor) },
					}
				: undefined,

	/**
	 * The shape of the corners and the ends of the line.
	 */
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

const scale = (value: unknown, factor: number) =>
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	mapOutputs(value as Value<number>, (v) =>
		typeof v === 'number' ? v * factor : ['*', factor, v],
	);
