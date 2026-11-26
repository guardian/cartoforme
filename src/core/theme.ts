import { designFor, type DesignFactory } from './design';
import { groupFor, type GroupFactory } from './group';
import { layerFor, type LayerFactory } from './layer';
import { tool, type ToolFactory } from './tool';

export type Palette = Readonly<Record<string, `#${string}`>>;

export interface FaceSpec {
	readonly letterSpacing: number;
	/** The font of each weight. `regular` is the default weight. */
	readonly weights: Readonly<Record<string, string>> & {
		readonly regular: string;
	};
}

/** The values of the tokens. The types of a theme come from these values. */
export interface Spec {
	readonly palette: Palette;
	readonly colors: Readonly<Record<string, string>>;
	readonly faces: Readonly<Record<string, FaceSpec>>;
	readonly sizes: Readonly<Record<string, number>>;
	readonly options: object;
}

type Keys<T> = keyof T & string;

/**
 * A colour role takes a palette key, a palette key with an opacity in percent after a slash
 * (`'gray.450/62.5'`), or a `#`, `rgb` or `hsl` colour. The theme checks palette keys when it is made.
 */
export const isRawColor = (value: string): boolean =>
	value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl');

export type ColorKey<S extends Spec> = Keys<S['colors']>;
export type SizeKey<S extends Spec> = Keys<S['sizes']>;
/** A family, then an optional weight: `'sans.bold'`. The weight is `regular` by default. */
export type FaceKey<S extends Spec> = {
	[F in Keys<S['faces']>]: F | `${F}.${Keys<S['faces'][F]['weights']>}`;
}[Keys<S['faces']>];

/** Changes to the values of a theme. A face can change one weight and keep the others. */
export interface ThemeChanges<S extends Spec> {
	readonly palette?: Palette;
	readonly colors?: { readonly [K in keyof S['colors']]?: string };
	readonly faces?: {
		readonly [F in keyof S['faces']]?: {
			readonly letterSpacing?: number;
			readonly weights?: Partial<S['faces'][F]['weights']>;
		};
	};
	readonly sizes?: { readonly [K in keyof S['sizes']]?: number };
	readonly options?: Partial<S['options']>;
}

export interface FaceFont {
	readonly font: string;
	readonly letterSpacing: number;
}

/**
 * The tokens of a map, and the factories of everything that reads them. Make the root theme first.
 * Make each other theme with `extend`, so that it has the same tokens.
 */
export class Theme<S extends Spec> {
	/** The values that made this theme. */
	readonly spec: S;
	readonly options: S['options'];
	// The members are properties, not methods, so that a destructured `color` keeps its theme.
	/** The colour of a role, as a hex or `rgba()` string. */
	readonly color: (key: ColorKey<S>) => string;
	/** The font and the letter spacing of a face. */
	readonly face: (key: FaceKey<S>) => FaceFont;
	/** A text size in px. */
	readonly size: (key: SizeKey<S>) => number;

	readonly design: DesignFactory<S>;
	readonly group: GroupFactory<S>;
	readonly tool: ToolFactory<S> = tool;
	readonly layer: LayerFactory<S>;

	constructor(spec: S) {
		this.spec = spec;
		this.options = spec.options;

		const colors = new Map<string, string>();
		for (const [role, input] of Object.entries(spec.colors)) {
			colors.set(role, resolve(input, spec.palette, role));
		}
		const faces: Readonly<Record<string, FaceSpec | undefined>> = spec.faces;
		const sizes: Readonly<Record<string, number | undefined>> = spec.sizes;

		this.color = (key) => {
			const color = colors.get(key);
			if (color === undefined) {
				throw new Error(`The theme has no colour "${key}".`);
			}
			return color;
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
		this.design = designFor(this);
		this.group = groupFor(this);
		this.layer = layerFor(this);
	}

	/** A new theme with some values changed. A colour can use a palette key that the same changes add. */
	extend(changes: ThemeChanges<S>): Theme<S> {
		return new Theme(merge(this.spec, changes));
	}
}

/** Makes the root theme. It must give a value to each token. */
export const theme = <S extends Spec>(spec: S): Theme<S> => new Theme(spec);

function merge<S extends Spec>(spec: S, changes: ThemeChanges<S>): S {
	const faces: Record<string, FaceSpec> = { ...spec.faces };
	for (const [family, change] of Object.entries(changes.faces ?? {})) {
		const face = faces[family];
		if (face !== undefined && change !== undefined) {
			faces[family] = {
				letterSpacing: change.letterSpacing ?? face.letterSpacing,
				weights: { ...face.weights, ...change.weights },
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
	} as unknown as S;
}

function resolve(
	input: string,
	palette: Readonly<Record<string, string | undefined>>,
	role: string,
): string {
	if (isRawColor(input)) {
		return input;
	}
	const [key = '', percent] = input.split('/');
	const hex = palette[key];
	if (hex === undefined) {
		throw new Error(
			`The colour "${role}" uses "${key}", which is not in the palette.`,
		);
	}
	if (percent === undefined) {
		return hex;
	}
	const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
	return `rgba(${r}, ${g}, ${b}, ${Number(percent) / 100})`;
}
