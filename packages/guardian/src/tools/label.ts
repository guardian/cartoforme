import {
	mapOutputs,
	tool,
	type FaceKey,
	type LayerGL,
	type LayerPart,
	type SizeKey,
	type Theme,
	type Value,
} from '#core';
import { colorOf, type Color } from './color';

const haloWidths = { none: 0, thin: 1, medium: 1.4, thick: 2 } as const;

export type Weight = 'regular' | 'bold';

export type Style = 'normal' | 'italic';

export const label = tool({
	/**
	 * The text of the label: a GL expression. By default, the `textField` option of the theme.
	 */
	text: (field: Value<string>) => () => ({ layout: { 'text-field': field } }),

	/**
	 * A family, then an optional weight: `'sans.bold'`. A GL expression gives a face key at each output.
	 */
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

	/**
	 * A size key such as `'lg'`, or px: a number, a `zoom()` ramp, or any GL expression.
	 */
	size:
		(size: Value<number | SizeKey>) =>
		({ theme }) => ({
			layout: {
				'text-size': mapOutputs(size, (s) =>
					typeof s === 'string' ? theme.size(s) : s,
				),
			},
		}),

	/**
	 * A colour role, such as `'place.label.subject'`, or a colour.
	 */
	color:
		(value: Value<Color>) =>
		({ theme }) => ({ paint: { 'text-color': colorOf(theme, value) } }),

	/**
	 * The weight of the typeface. The family and the style stay.
	 */
	weight:
		(weight: Weight) =>
		({ gl, theme }) =>
			refont(gl, theme, (face) => ({ ...face, weight })),

	/**
	 * Italic or not. The family and the weight stay.
	 */
	style:
		(style: Style) =>
		({ gl, theme }) =>
			refont(gl, theme, (face) => ({ ...face, style })),

	/**
	 * The outline around the text, in the `halo` colour. `thin` 1px, `medium` 1.4px, `thick` 2px,
	 * or `none`.
	 */
	halo:
		(width: keyof typeof haloWidths = 'medium') =>
		({ theme }) => ({
			paint: {
				'text-halo-color': theme.color('halo'),
				'text-halo-width': haloWidths[width],
				'text-halo-blur': 1,
			},
		}),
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

interface Face {
	family: string;
	weight: Weight;
	style: Style;
}

// The weights of a face in the theme are `regular`, `bold`, `italic` and `boldItalic`.
function parse(key: FaceKey): Face {
	const [family = '', name = 'regular'] = key.split('.');
	return {
		family,
		weight: name.startsWith('bold') ? 'bold' : 'regular',
		style: name.toLowerCase().endsWith('italic') ? 'italic' : 'normal',
	};
}

function keyOf({ family, weight, style }: Face): FaceKey {
	const italic = style === 'italic';
	let name: string = weight;
	if (italic) {
		name = weight === 'bold' ? 'boldItalic' : 'italic';
	}
	// The theme checks the key.
	return `${family}.${name}` as FaceKey;
}

// Changes the font at each output and keeps the letter spacing, which a design can set apart from the face.
function refont(
	gl: LayerGL,
	theme: Theme,
	change: (face: Face) => Face,
): LayerPart<'symbol'> {
	const fonts = gl.layout['text-font'];

	if (fonts === undefined) {
		throw new Error(
			'The label has no typeface to change. Give one with `label.typeface`.',
		);
	}

	return {
		layout: {
			// oxlint-disable-next-line typescript/no-unsafe-type-assertion
			'text-font': mapOutputs(fonts as Value<string[]>, (output) => {
				const font = Array.isArray(output) ? output[0] : undefined;
				if (typeof font !== 'string') {
					throw new Error(
						'Each output of `text-font` must be a list of fonts.',
					);
				}
				return [theme.face(keyOf(change(parse(theme.faceOf(font))))).font];
			}),
		},
	};
}
