/** The token names that the designs of a system can use. */
export interface Contract {
	/** The colour roles. */
	readonly colors: object;
	/** The font families, each with the names of its weights. */
	readonly faces: object;
	/** The text sizes. */
	readonly sizes: object;
	/** Settings that the designs and tools of the system read. */
	readonly options: object;
}

export type Palette = Readonly<Record<string, `#${string}`>>;

type Keys<T> = keyof T & string;

/**
 * A colour role takes a palette key, a palette key with an opacity in percent after a slash
 * (`'gray.450/62.5'`), or a `#`, `rgb` or `hsl` colour. The theme checks palette keys when it is made.
 */
export const isRawColor = (value: string): boolean =>
	value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl');

export type ColorKey<C extends Contract> = Keys<C['colors']>;
export type SizeKey<C extends Contract> = Keys<C['sizes']>;
/** A family, then an optional weight: `'sans.bold'`. The weight is `regular` by default. */
export type FaceKey<C extends Contract> = {
	[F in Keys<C['faces']>]: F | `${F}.${C['faces'][F] & string}`;
}[Keys<C['faces']>];

export interface Face<W extends string = string> {
	readonly letterSpacing: number;
	/** The font of each weight. */
	readonly weights: Readonly<Record<W | 'regular', string>>;
}

/** The values of the tokens of a contract. */
export interface ThemeSpec<C extends Contract> {
	readonly palette: Palette;
	readonly colors: { readonly [R in keyof C['colors']]: string };
	readonly faces: {
		readonly [F in keyof C['faces']]: Face<C['faces'][F] & string>;
	};
	readonly sizes: { readonly [S in keyof C['sizes']]: number };
	readonly options: C['options'];
}

type Changes<T> = { readonly [K in keyof T]?: Partial<T[K]> };

/** Changes to the values of a theme. A face can change one weight and keep the others. */
export type ThemeChanges<C extends Contract> = Omit<
	Changes<ThemeSpec<C>>,
	'faces'
> & {
	readonly faces?: {
		readonly [F in keyof C['faces']]?: {
			readonly letterSpacing?: number;
			readonly weights?: Partial<Face<C['faces'][F] & string>['weights']>;
		};
	};
};

export interface FaceFont {
	readonly font: string;
	readonly letterSpacing: number;
}

// The key-taking members are properties, not methods. Thus a theme with more tokens can stand in for a theme with fewer.
/** The token values of a contract. */
export interface Theme<C extends Contract> {
	/** The values that made this theme. Use them to make a related theme. */
	readonly spec: ThemeSpec<C>;
	readonly options: Readonly<C['options']>;
	/** The colour of a role, as a hex or `rgba()` string. */
	readonly color: (key: ColorKey<C>) => string;
	/** The font and the letter spacing of a face. */
	readonly face: (key: FaceKey<C>) => FaceFont;
	/** A text size in px. */
	readonly size: (key: SizeKey<C>) => number;
	/** A new theme with some values changed. A colour can use a palette key that the same changes add. */
	extend(changes: ThemeChanges<C>): Theme<C>;
}

/**
 * Binds a contract. The factories that it gives are typed by the contract.
 */
export function system<C extends Contract>() {
	return {
		/** Makes a theme. It must give a value to each token of the contract. */
		// The code of `make` reads the values by name. TypeScript cannot follow the types of the contract into it.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		theme: make as unknown as (spec: ThemeSpec<C>) => Theme<C>,
	};
}

type Table<V> = Readonly<Record<string, V | undefined>>;

interface LooseFace {
	letterSpacing: number;
	weights: Table<string>;
}

interface Loose {
	readonly palette: Table<string>;
	readonly colors: Table<string>;
	readonly faces: Table<LooseFace>;
	readonly sizes: Table<number>;
	readonly options: object;
}

interface LooseChanges {
	readonly palette?: Table<string>;
	readonly colors?: Table<string>;
	readonly faces?: Table<Partial<LooseFace>>;
	readonly sizes?: Table<number>;
	readonly options?: object;
}

interface LooseTheme {
	readonly spec: Loose;
	readonly options: object;
	color(key: string): string;
	face(key: string): FaceFont;
	size(key: string): number;
	extend(changes: LooseChanges): LooseTheme;
}

function make(spec: Loose): LooseTheme {
	const colors = new Map<string, string>();
	for (const [role, input] of Object.entries(spec.colors)) {
		if (input !== undefined) {
			colors.set(role, resolve(input, spec.palette, role));
		}
	}

	return {
		spec,
		options: spec.options,
		color: (key) => {
			const color = colors.get(key);
			if (color === undefined) {
				throw new Error(`The theme has no colour "${key}".`);
			}
			return color;
		},
		face: (key) => {
			const [family = '', weight = 'regular'] = key.split('.');
			const face = spec.faces[family];
			const font = face?.weights[weight];
			if (face === undefined || font === undefined) {
				throw new Error(`The theme has no face "${key}".`);
			}
			return { font, letterSpacing: face.letterSpacing };
		},
		size: (key) => {
			const size = spec.sizes[key];
			if (size === undefined) {
				throw new Error(`The theme has no size "${key}".`);
			}
			return size;
		},
		extend: (changes) => make(merge(spec, changes)),
	};
}

function merge(spec: Loose, changes: LooseChanges): Loose {
	const faces = { ...spec.faces };
	for (const [family, change] of Object.entries(changes.faces ?? {})) {
		const face = faces[family];
		if (face !== undefined && change !== undefined) {
			faces[family] = {
				letterSpacing: change.letterSpacing ?? face.letterSpacing,
				weights: { ...face.weights, ...change.weights },
			};
		}
	}
	return {
		palette: { ...spec.palette, ...changes.palette },
		colors: { ...spec.colors, ...changes.colors },
		faces,
		sizes: { ...spec.sizes, ...changes.sizes },
		options: { ...spec.options, ...changes.options },
	};
}

function resolve(input: string, palette: Table<string>, role: string): string {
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
