import { mapOutputs, tool, type Value } from '../core';
import type { FaceKey, HaloKey, SizeKey } from '../themes';
import { colorOf, type Color } from './color';

export const label = tool({
	/** The text of the label: a GL expression. By default, the `textField` option of the theme. */
	text: (field: Value<string>) => () => ({ layout: { 'text-field': field } }),
	/** A family, then an optional weight: `'sans.bold'`. A GL expression gives a face key at each output. */
	typeface:
		(face: Value<FaceKey>) =>
		({ theme }) => {
			const of = (output: unknown) => theme.font(faceKey(output)).layout;
			return {
				layout: {
					'text-font': mapOutputs(face, (f) => of(f)['text-font']),
					'text-letter-spacing': mapOutputs(
						face,
						(f) => of(f)['text-letter-spacing'],
					),
				},
			};
		},
	/** A size key such as `'lg'`, or px: a number, a `zoom()` ramp, or any GL expression. */
	size:
		(size: Value<number | SizeKey>) =>
		({ theme }) => ({
			layout: {
				'text-size': mapOutputs(size, (s) =>
					typeof s === 'string' ? theme.size(s) : s,
				),
			},
		}),
	/** A colour role, such as `'place.label.strong'`, or a colour. */
	color:
		(value: Value<Color>) =>
		({ theme }) => ({ paint: { 'text-color': colorOf(theme, value) } }),
	/** The outline around the text. */
	halo:
		(width: HaloKey) =>
		({ theme }) =>
			theme.halo(width),
	/** Removes the outline around the text. */
	hideHalo: () => () => ({ paint: { 'text-halo-width': 0 } }),
});

function faceKey(output: unknown): FaceKey {
	if (typeof output !== 'string') {
		throw new Error(
			'Each output of a face must be a face key, such as "sans.bold".',
		);
	}
	// The theme checks the key.
	return output as FaceKey;
}
