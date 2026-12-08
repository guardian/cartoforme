import {
	type OklchChange,
	adjust,
	mixToward,
	parse,
	withOpacity,
} from './color';

export type Palette = Readonly<Record<string, `#${string}`>>;

export interface FaceSpec {
	readonly letterSpacing: number;

	/**
	 * The font of each weight. `regular` is the default weight.
	 */
	readonly weights: Readonly<Record<string, string>> & {
		readonly regular: string;
	};
}

/**
 * The URLs that give the fonts and the icons of the layers. A printer adds them to its output
 * when a layer uses them.
 */
export interface Resources {
	/**
	 * The GL glyphs URL, with `{fontstack}` and `{range}`.
	 */
	readonly glyphs?: string;

	/**
	 * The URL of each sprite, by id. In GL, an icon of a sprite is `id:name`, such as `'guardian:circle-12'`.
	 */
	readonly sprites?: Readonly<Record<string, string>>;
}

/**
 * What the values of the tokens must satisfy. Write the values with `satisfies SpecShape`.
 */
export interface SpecShape {
	/**
	 * The function that `palette` makes.
	 */
	// A method, so that a palette with fewer keys than `string` still satisfies the shape.
	palette(key: string, change?: ColorChange): string;
	readonly colors: Readonly<Record<string, string>>;
	readonly faces: Readonly<Record<string, FaceSpec>>;
	readonly sizes: Readonly<Record<string, number>>;
	readonly options: object;
	readonly resources?: Resources;
}

/**
 * The project gives the type of its tokens with `declare module`. Without it, a token key is any string.
 * Give the type of the values (`typeof spec`), not the type of a theme. The type of a theme depends on this.
 */
export interface Register {}

export type Spec = Register extends { spec: infer S extends SpecShape }
	? S
	: SpecShape;

type Keys<T> = keyof T & string;

/**
 * Tells a `#`, `rgb` or `hsl` colour from the key of a colour role.
 */
export const isRawColor = (value: string): boolean =>
	value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl');

export type ColorKey = Keys<Spec['colors']>;

export type PaletteKey = Parameters<Spec['palette']>[0];

/**
 * Changes to a colour. They apply in this order: the lightness, the chroma and the hue (in OKLCH),
 * then `mix`, then `opacity`.
 *
 * A change of lightness is the same in every theme, but `mix` follows the colour it mixes toward.
 * So in a design, prefer `mix` toward the background to make a colour fainter or stronger.
 */
export interface ColorChange<K extends string = string> extends OklchChange {
	/**
	 * Part of the way to another colour: `['background', 0.5]` is halfway. A negative part moves away from it.
	 */
	readonly mix?: readonly [K, number];

	/**
	 * From 0 to 1.
	 */
	readonly opacity?: number;
}

export type SizeKey = Keys<Spec['sizes']>;

/**
 * A family, then an optional weight: `'sans.bold'`. The weight is `regular` by default.
 */
export type FaceKey = {
	[F in Keys<Spec['faces']>]: F | `${F}.${Keys<Spec['faces'][F]['weights']>}`;
}[Keys<Spec['faces']>];

/**
 * Changes to the values of a theme. A face can change one weight and keep the others.
 */
export interface ThemeChanges {
	readonly colors?: { readonly [K in keyof Spec['colors']]?: string };
	readonly faces?: {
		readonly [F in keyof Spec['faces']]?: {
			readonly letterSpacing?: number;
			readonly weights?: Partial<Spec['faces'][F]['weights']>;
		};
	};
	readonly sizes?: { readonly [K in keyof Spec['sizes']]?: number };
	readonly options?: Partial<Spec['options']>;

	/**
	 * Changes to the URLs. A sprite changes by its id, and the other sprites stay.
	 */
	readonly resources?: Resources;
}

export interface FaceFont {
	readonly font: string;
	readonly letterSpacing: number;
}

/**
 * The tokens of a map. Make the root theme first. Make each other theme with `extend`, so that it has the same tokens.
 */
export class Theme {
	/**
	 * The values that made this theme.
	 */
	readonly spec: Spec;

	readonly options: Spec['options'];

	readonly resources: Resources;

	// The members are properties, not methods, so that a destructured `color` keeps its theme...

	/**
	 * The colour of a role, with an optional change, as a hex or `rgba()` string.
	 */
	readonly color: (key: ColorKey, change?: ColorChange<ColorKey>) => string;

	/**
	 * A colour of the palette, with an optional change, as a hex or `rgba()` string.
	 */
	readonly palette: Spec['palette'];

	/**
	 * The font and the letter spacing of a face.
	 */
	readonly face: (key: FaceKey) => FaceFont;

	/**
	 * A text size in px.
	 */
	readonly size: (key: SizeKey) => number;

	constructor(spec: Spec) {
		this.spec = spec;
		this.options = spec.options;
		this.resources = spec.resources ?? {};

		for (const [role, color] of Object.entries(spec.colors)) {
			parse(color, role);
		}

		const colors: Readonly<Record<string, string | undefined>> = spec.colors;
		const faces: Readonly<Record<string, FaceSpec | undefined>> = spec.faces;
		const sizes: Readonly<Record<string, number | undefined>> = spec.sizes;

		const roleColor = (key: string) => {
			const color = colors[key];
			if (color === undefined) {
				throw new Error(`The theme has no colour "${key}".`);
			}
			return color;
		};

		this.color = (key, change) =>
			applyChange(roleColor(key), change, key, roleColor);

		this.palette = spec.palette;

		this.face = (key) => {
			const [family = '', weight = 'regular'] = key.split('.');
			const face = faces[family];
			const font = face?.weights[weight];
			if (face === undefined || font === undefined) {
				throw new Error(`The theme has no face "${key}".`);
			}
			return { font, letterSpacing: face.letterSpacing };
		};

		this.size = (key) => {
			const size = sizes[key];
			if (size === undefined) {
				throw new Error(`The theme has no size "${key}".`);
			}
			return size;
		};
	}

	/**
	 * A new theme with some values changed. The palette stays the same.
	 */
	extend(changes: ThemeChanges): Theme {
		return new Theme(merge(this.spec, changes));
	}
}

/**
 * Makes the root theme. It must give a value to each token.
 */
export const theme = (spec: Spec): Theme => new Theme(spec);

/**
 * Gives each colour of a palette, with an optional change. Use it to write the colour roles of a
 * spec, and give it to the spec as its `palette`.
 */
export const palette =
	<P extends Palette>(colors: P) =>
	(key: Keys<P>, change?: ColorChange<Keys<P>>): string => {
		const swatches: Readonly<Record<string, string | undefined>> = colors;

		const swatch = (k: string) => {
			const color = swatches[k];
			if (color === undefined) {
				throw new Error(`The palette has no colour "${k}".`);
			}
			return color;
		};

		return applyChange(swatch(key), change, key, swatch);
	};

function applyChange(
	color: string,
	change: ColorChange | undefined,
	name: string,
	colorOf: (key: string) => string,
): string {
	if (change === undefined) {
		return color;
	}

	const { lightness, chroma, hue, mix, opacity } = change;
	let result = color;

	if (lightness !== undefined || chroma !== undefined || hue !== undefined) {
		result = adjust(result, change, name);
	}

	if (mix !== undefined) {
		result = mixToward(result, colorOf(mix[0]), mix[1], name);
	}

	if (opacity !== undefined) {
		result = withOpacity(result, opacity, name);
	}

	return result;
}

/**
 * The theme of a render that is given none. It has no tokens, so a layer that asks for one fails.
 */
// The empty spec has no keys, but `Spec` needs the keys of the project.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const bareTheme = new Theme({
	palette: palette({}),
	colors: {},
	faces: {},
	sizes: {},
	options: {},
} as unknown as Spec);

function merge(spec: Spec, changes: ThemeChanges): Spec {
	const faces: Record<string, FaceSpec> = { ...spec.faces };

	for (const [family, change] of Object.entries(changes.faces ?? {})) {
		const face = faces[family];

		if (face !== undefined && change !== undefined) {
			const weights: Record<string, string> = {};

			for (const [weight, font] of Object.entries(change.weights ?? {})) {
				if (font !== undefined) {
					weights[weight] = font;
				}
			}

			faces[family] = {
				letterSpacing: change.letterSpacing ?? face.letterSpacing,
				weights: { ...face.weights, ...weights },
			};
		}
	}

	// `changes` can only change values, so the result has the keys of `spec`.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return {
		palette: spec.palette,
		colors: { ...spec.colors, ...changes.colors },
		faces,
		sizes: { ...spec.sizes, ...changes.sizes },
		options: { ...spec.options, ...changes.options },
		resources: {
			glyphs: changes.resources?.glyphs ?? spec.resources?.glyphs,
			sprites: { ...spec.resources?.sprites, ...changes.resources?.sprites },
		},
	} as unknown as Spec;
}
