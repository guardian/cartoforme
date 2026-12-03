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
	readonly palette: Palette;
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
 * A colour role takes a palette key, a palette key with a change of HSL lightness in percentage
 * points (`'gray+36'`, `'gray-6'`), or a `#`, `rgb` or `hsl` colour. The theme checks palette keys
 * when it is made.
 */
export const isRawColor = (value: string): boolean =>
	value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl');

export type ColorKey = Keys<Spec['colors']>;

interface ColorChanges {
	/**
	 * Part of the way to the `background` role: `0.5` is halfway.
	 */
	readonly fainter: number;

	/**
	 * Further away from the `background` role, by a part of the distance between them.
	 */
	readonly stronger: number;

	readonly opacity: number;
}

/**
 * One change to the colour of a role. Each amount is from 0 to 1. The role must be a hex colour.
 */
export type ColorChange = {
	[K in keyof ColorChanges]: Pick<ColorChanges, K> & {
		readonly [O in Exclude<keyof ColorChanges, K>]?: never;
	};
}[keyof ColorChanges];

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
	readonly palette?: Palette;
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
	readonly color: (key: ColorKey, change?: ColorChange) => string;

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

		const colors = new Map<string, string>();

		for (const [role, input] of Object.entries(spec.colors)) {
			colors.set(role, resolve(input, spec.palette, role));
		}

		const faces: Readonly<Record<string, FaceSpec | undefined>> = spec.faces;
		const sizes: Readonly<Record<string, number | undefined>> = spec.sizes;

		const roleColor = (key: string) => {
			const color = colors.get(key);
			if (color === undefined) {
				throw new Error(`The theme has no colour "${key}".`);
			}
			return color;
		};

		this.color = (key, change) => {
			const hex = roleColor(key);

			if (change === undefined) {
				return hex;
			}

			const color = rgbOf(hex, key);

			if (change.opacity !== undefined) {
				return `rgba(${color.join(', ')}, ${change.opacity})`;
			}

			const background = rgbOf(roleColor('background'), 'background');
			const t = change.fainter ?? -(change.stronger ?? 0);

			return hexOf(color.map((c, i) => c + ((background[i] ?? c) - c) * t));
		};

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
	 * A new theme with some values changed. A colour can use a palette key that the same changes add.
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
 * The theme of a render that is given none. It has no tokens, so a layer that asks for one fails.
 */
// The empty spec has no keys, but `Spec` needs the keys of the project.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const bareTheme = new Theme({
	palette: {},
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
		palette: { ...spec.palette, ...changes.palette },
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

function resolve(
	input: string,
	palette: Readonly<Record<string, string | undefined>>,
	role: string,
): string {
	if (isRawColor(input)) {
		return input;
	}

	const exact = palette[input];

	if (exact !== undefined) {
		return exact;
	}

	const [, key = input, points] =
		/^(.+?)([+-]\d+(?:\.\d+)?)$/.exec(input) ?? [];
	const hex = palette[key];

	if (hex === undefined || points === undefined) {
		throw new Error(
			`The colour "${role}" uses "${key}", which is not in the palette.`,
		);
	}

	return hexOf(lighten(rgbOf(hex, input), Number(points)));
}

// Changes the HSL lightness by `points` percentage points, and keeps the hue and the saturation.
function lighten(rgb: number[], points: number): number[] {
	const [r = 0, g = 0, b = 0] = rgb.map((c) => c / 255);
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const l = (max + min) / 2;
	const d = max - min;
	const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));

	let h = 0;
	if (d !== 0 && max === r) {
		h = ((g - b) / d) % 6;
	} else if (d !== 0 && max === g) {
		h = (b - r) / d + 2;
	} else if (d !== 0) {
		h = (r - g) / d + 4;
	}

	const lightness = Math.min(1, Math.max(0, l + points / 100));
	const chroma = (1 - Math.abs(2 * lightness - 1)) * s;
	const x = chroma * (1 - Math.abs((((h % 2) + 2) % 2) - 1));
	const m = lightness - chroma / 2;
	const sector = Math.floor(((h % 6) + 6) % 6);
	const [r1, g1, b1] = [
		[chroma, x, 0],
		[x, chroma, 0],
		[0, chroma, x],
		[0, x, chroma],
		[x, 0, chroma],
		[chroma, 0, x],
	][sector] ?? [0, 0, 0];

	return [r1, g1, b1].map((c = 0) => (c + m) * 255);
}

function rgbOf(color: string, name: string): number[] {
	const digits = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1];

	if (digits === undefined) {
		throw new Error(
			`The colour "${name}" is "${color}", which is not a hex colour, so it cannot change.`,
		);
	}

	const full =
		digits.length === 3 ? [...digits].map((d) => d + d).join('') : digits;

	return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

const hexOf = (rgb: number[]) =>
	`#${rgb
		.map((c) =>
			Math.round(Math.min(255, Math.max(0, c)))
				.toString(16)
				.padStart(2, '0'),
		)
		.join('')}`;
