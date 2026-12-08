import {
	type OklchChange,
	adjust,
	mixToward,
	parse,
	withOpacity,
} from './color';

export type Palette = Readonly<Record<string, `#${string}`>>;

export interface FaceShape {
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
 * What the tokens of a theme must satisfy. Write the tokens with `satisfies TokenShape`.
 */
export interface TokenShape {
	/**
	 * The function that `palette` makes.
	 */
	// A method, so that a palette with fewer keys than `string` still satisfies the shape.
	palette(key: string, change?: ColorChange): string;
	readonly colors: Readonly<Record<string, string>>;
	readonly faces: Readonly<Record<string, FaceShape>>;
	readonly sizes: Readonly<Record<string, number>>;
	readonly options: object;
	readonly resources?: Resources;
}

/**
 * The project gives the type of its tokens with `declare module`, as `tokens`. Without it, a token
 * key is any string. Give the type of the tokens, not of a theme: the type of a theme depends on it.
 */
export interface Register {}

export type Tokens = Register extends { tokens: infer T extends TokenShape }
	? T
	: TokenShape;

type Keys<T> = keyof T & string;

/**
 * Tells a `#`, `rgb` or `hsl` colour from the key of a colour role.
 */
export const isRawColor = (value: string): boolean =>
	value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl');

export type ColorKey = Keys<Tokens['colors']>;

export type PaletteKey = Parameters<Tokens['palette']>[0];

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

export type SizeKey = Keys<Tokens['sizes']>;

/**
 * A family, then an optional weight: `'sans.bold'`. The weight is `regular` by default.
 */
export type FaceKey = {
	[F in Keys<Tokens['faces']>]:
		| F
		| `${F}.${Keys<Tokens['faces'][F]['weights']>}`;
}[Keys<Tokens['faces']>];

/**
 * Changes to the tokens of a theme. A face can change one weight and keep the others.
 */
export interface ThemeChanges {
	readonly colors?: { readonly [K in keyof Tokens['colors']]?: string };
	readonly faces?: {
		readonly [F in keyof Tokens['faces']]?: {
			readonly letterSpacing?: number;
			readonly weights?: Partial<Tokens['faces'][F]['weights']>;
		};
	};
	readonly sizes?: { readonly [K in keyof Tokens['sizes']]?: number };
	readonly options?: Partial<Tokens['options']>;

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
 * The tokens of a map. Make the root theme with `theme`. Make each other theme with `with`, so
 * that it has the same tokens.
 */
export class Theme {
	readonly options: Tokens['options'];

	readonly resources: Resources;

	// The members are properties, not methods, so that a destructured `color` keeps its theme...

	/**
	 * The colour of a role, with an optional change, as a hex or `rgba()` string.
	 */
	readonly color: (key: ColorKey, change?: ColorChange<ColorKey>) => string;

	/**
	 * A colour of the palette, with an optional change, as a hex or `rgba()` string.
	 */
	readonly palette: Tokens['palette'];

	/**
	 * The font and the letter spacing of a face.
	 */
	readonly face: (key: FaceKey) => FaceFont;

	/**
	 * The face key of a font of the theme, such as `'sans.bold'`.
	 */
	readonly faceOf: (font: string) => FaceKey;

	/**
	 * A text size in px.
	 */
	readonly size: (key: SizeKey) => number;

	/**
	 * A new theme with some tokens changed. It cannot add a token, and the palette stays the same.
	 */
	readonly with: (changes: ThemeChanges) => Theme;

	constructor(tokens: Tokens) {
		this.options = tokens.options;
		this.resources = tokens.resources ?? {};

		for (const [role, color] of Object.entries(tokens.colors)) {
			parse(color, role);
		}

		const colors: Readonly<Record<string, string | undefined>> = tokens.colors;
		const faces: Readonly<Record<string, FaceShape | undefined>> = tokens.faces;
		const sizes: Readonly<Record<string, number | undefined>> = tokens.sizes;

		const roleColor = (key: string) => {
			const color = colors[key];
			if (color === undefined) {
				throw new Error(`The theme has no colour "${key}".`);
			}
			return color;
		};

		this.color = (key, change) =>
			applyChange(roleColor(key), change, key, roleColor);

		this.palette = tokens.palette;

		this.face = (key) => {
			const [family = '', weight = 'regular'] = key.split('.');
			const face = faces[family];
			const font = face?.weights[weight];
			if (face === undefined || font === undefined) {
				throw new Error(`The theme has no face "${key}".`);
			}
			return { font, letterSpacing: face.letterSpacing };
		};

		const keys = new Map(
			Object.entries(tokens.faces).flatMap(([family, face]) =>
				Object.entries(face.weights).map(([weight, font]) => [
					font,
					`${family}.${weight}`,
				]),
			),
		);

		this.faceOf = (font) => {
			const key = keys.get(font);
			if (key === undefined) {
				throw new Error(`The theme has no font "${font}".`);
			}
			// oxlint-disable-next-line typescript/no-unsafe-type-assertion
			return key as FaceKey;
		};

		this.size = (key) => {
			const size = sizes[key];
			if (size === undefined) {
				throw new Error(`The theme has no size "${key}".`);
			}
			return size;
		};

		this.with = (changes) => new Theme(merge(tokens, changes));
	}
}

/**
 * Makes the root theme. It must give a value to each token.
 */
export const theme = (tokens: Tokens): Theme => new Theme(tokens);

/**
 * Gives each colour of a palette, with an optional change. Use it to write the colour roles of the
 * tokens, and give it to the tokens as their `palette`.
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
// The empty tokens have no keys, but `Tokens` needs the keys of the project.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const bareTheme = /* @__PURE__ */ new Theme({
	palette: palette({}),
	colors: {},
	faces: {},
	sizes: {},
	options: {},
} as unknown as Tokens);

function merge(tokens: Tokens, changes: ThemeChanges): Tokens {
	const faces: Record<string, FaceShape> = { ...tokens.faces };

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

	// `changes` can only change tokens, so the result has the keys of `tokens`.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return {
		palette: tokens.palette,
		colors: { ...tokens.colors, ...changes.colors },
		faces,
		sizes: { ...tokens.sizes, ...changes.sizes },
		options: { ...tokens.options, ...changes.options },
		resources: {
			glyphs: changes.resources?.glyphs ?? tokens.resources?.glyphs,
			sprites: { ...tokens.resources?.sprites, ...changes.resources?.sprites },
		},
	} as unknown as Tokens;
}
