import { mapOutputs, type Value } from '../../../src/core';
import type { FaceKey as Faces, SizeKey as Sizes } from '../../../src/core';
import { tool } from '../theme';
import type { Guardian } from '../theme';
import { colorOf, type Color } from './color';

type FaceKey = Faces<Guardian>;
type SizeKey = Sizes<Guardian>;

const haloWidths = { thin: 1, medium: 1.4, thick: 2 } as const;

export const label = tool({
	/** The text of the label: a GL expression. By default, the `textField` option of the theme. */
	text: (field: Value<string>) => () => ({ layout: { 'text-field': field } }),
	/** A family, then an optional weight: `'sans.bold'`. A GL expression gives a face key at each output. */
	typeface:
		(face: Value<FaceKey>) =>
		({ theme }) => {
			const of = (output: unknown) => theme.face(faceKey(output));
			return {
				layout: {
					'text-font': mapOutputs(face, (f) => [of(f).font]),
					'text-letter-spacing': mapOutputs(face, (f) => of(f).letterSpacing),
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
	/** The outline around the text, in the `halo` colour. `thin` 1px, `medium` 1.4px, `thick` 2px. */
	halo:
		(width: keyof typeof haloWidths = 'medium') =>
		({ theme }) => ({
			paint: {
				'text-halo-color': theme.color('halo'),
				'text-halo-width': haloWidths[width],
				'text-halo-blur': 1,
			},
		}),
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
