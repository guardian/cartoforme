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
 * A palette key, a palette key with an opacity in percent after a slash (`'gray.450/62.5'`), or a
 * `#`, `rgb` or `hsl` colour. The theme checks palette keys when it is made.
 */
export type ColorInput = string;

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
	readonly colors: { readonly [R in keyof C['colors']]: ColorInput };
	readonly faces: {
		readonly [F in keyof C['faces']]: Face<C['faces'][F] & string>;
	};
	readonly sizes: { readonly [S in keyof C['sizes']]: number };
	readonly options: C['options'];
}

export interface ThemeChanges<C extends Contract> {
	readonly palette?: Palette;
	readonly colors?: { readonly [R in keyof C['colors']]?: ColorInput };
	readonly faces?: {
		readonly [F in keyof C['faces']]?: {
			readonly letterSpacing?: number;
			readonly weights?: Partial<Face<C['faces'][F] & string>['weights']>;
		};
	};
	readonly sizes?: { readonly [S in keyof C['sizes']]?: number };
	readonly options?: Partial<C['options']>;
}

export interface FaceLayout {
	readonly layout: {
		readonly 'text-font': [string];
		readonly 'text-letter-spacing': number;
	};
}

// The key-taking members are properties, not methods. Thus a theme with more tokens can stand in for a theme with fewer.
/** The token values of a contract. */
export interface Theme<C extends Contract> {
	/** The values that made this theme. Use them to make a related theme. */
	readonly spec: ThemeSpec<C>;
	readonly options: Readonly<C['options']>;
	/** The colour of a role, as a hex or `rgba()` string. */
	readonly color: (key: ColorKey<C>) => string;
	/** The `text-font` and `text-letter-spacing` of a face. */
	readonly face: (key: FaceKey<C>) => FaceLayout;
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
		theme: (spec: ThemeSpec<C>): Theme<C> => make(spec),
	};
}

type Table<V> = Readonly<Record<string, V | undefined>>;

// The specs and changes, as the code below reads them.
interface Loose {
	readonly palette: Table<string>;
	readonly colors: Table<string>;
	readonly faces: Table<{ letterSpacing: number; weights: Table<string> }>;
	readonly sizes: Table<number>;
	readonly options: object;
}

function make<C extends Contract>(spec: ThemeSpec<C>): Theme<C> {
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	const loose = spec as unknown as Loose;
	const colors = new Map<string, string>();
	for (const [role, input] of Object.entries(loose.colors)) {
		if (input !== undefined) {
			colors.set(role, resolve(input, loose.palette, role));
		}
	}

	const theme = {
		spec,
		options: loose.options,
		color: (key: string) => {
			const color = colors.get(key);
			if (color === undefined) {
				throw new Error(`The theme has no colour "${key}".`);
			}
			return color;
		},
		face: (key: string) => {
			const [family = '', weight = 'regular'] = key.split('.');
			const face = loose.faces[family];
			const font = face?.weights[weight];
			if (face === undefined || font === undefined) {
				throw new Error(`The theme has no face "${key}".`);
			}
			return {
				layout: {
					'text-font': [font],
					'text-letter-spacing': face.letterSpacing,
				},
			};
		},
		size: (key: string) => {
			const size = loose.sizes[key];
			if (size === undefined) {
				throw new Error(`The theme has no size "${key}".`);
			}
			return size;
		},
		extend: (changes: object) =>
			// oxlint-disable-next-line typescript/no-unsafe-type-assertion
			make(merge(loose, changes as Partial<Loose>) as unknown as ThemeSpec<C>),
	};
	// TypeScript cannot follow the types of the contract into the code above.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return theme as unknown as Theme<C>;
}

function merge(spec: Loose, changes: Partial<Loose>): Loose {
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
	if (
		input.startsWith('#') ||
		input.startsWith('rgb') ||
		input.startsWith('hsl')
	) {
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
