import type { LayerPart } from '../core';
import type { Theme } from './theme';

const families = {
	sans: {
		letterSpacing: 0.05,
		weights: {
			regular: 'Gdn Text Sans TS3Regular',
			bold: 'Gdn Text Sans TS3Bold',
			italic: 'Gdn Text Sans TS3Regular It',
		},
	},
	headline: {
		letterSpacing: 0.06,
		weights: {
			regular: 'GH Guardian Headline Regular',
			bold: 'GH Guardian Headline Bold',
		},
	},
	egyptian: {
		letterSpacing: 0.1,
		weights: {
			regular: 'Guardian Text Egyptian Regular',
			bold: 'Guardian Text Egyptian Bold',
		},
	},
} as const;

const sizes = { sm: 12, md: 14, lg: 16, xl: 18 } as const;

const familySpecs: Record<string, FamilySpec | undefined> = families;
const sizeValues: Record<string, number | undefined> = sizes;

/**
 * Returns the `text-font`, `text-size` and `text-letter-spacing` layout properties of a font.
 *
 * The key is `family.weight.size`. The weight and the size are optional. They are `regular`
 * and `md` by default.
 *
 * @example
 * layer(font('sans.bold.lg'), halo(), { id: 'labels', type: 'symbol', ... })
 *
 * @see https://maplibre.org/maplibre-style-spec/layers/#text-font
 */
export function font<K extends FontKey>(
	key: K,
	theme?: Partial<Theme>,
): FontOf<K>;

// NOTE: fonts don't vary by theme yet, the argument is accepted so every helper is called the same way.
export function font(
	key: FontKey,
	_theme?: Partial<Theme>,
): LayerPart<'symbol'> {
	const [family = '', weight = 'regular', size = 'md'] = key.split('.');
	const spec = familySpecs[family];
	const typeface = spec?.weights[weight];
	const textSize = sizeValues[size];

	if (!spec || typeface === undefined || textSize === undefined) {
		throw new Error(`Unknown font "${key}"`);
	}

	return {
		layout: {
			'text-font': [typeface],
			'text-size': textSize,
			'text-letter-spacing': spec.letterSpacing,
		},
	};
}

export type FontKey = keyof Fonts;

export type FontOf<K extends FontKey> = Fonts[K];

// Hovers show the name of an interface, but they show each key of a type alias.
interface Fonts extends FontTable {}

type FontTable = {
	[K in Key]: {
		layout: {
			'text-font': [
				Families[FamilyOf<K>]['weights'][WeightOf<K> & Weight<FamilyOf<K>>],
			];
			'text-size': (typeof sizes)[SizeOf<K>];
			'text-letter-spacing': Families[FamilyOf<K>]['letterSpacing'];
		};
	};
};

type Key = {
	[F in Family]: F | `${F}.${Weight<F>}` | `${F}.${Weight<F>}.${Size}`;
}[Family];

interface FamilySpec {
	letterSpacing: number;
	weights: { regular: string } & Record<string, string>;
}

type Families = typeof families;
type Family = keyof Families;
type Weight<F extends Family> = keyof Families[F]['weights'] & string;
type Size = keyof typeof sizes;

type FamilyOf<K extends Key> = FirstPart<K> & Family;
type WeightOf<K extends Key> = K extends `${string}.${infer Rest}`
	? FirstPart<Rest>
	: 'regular';
type SizeOf<K extends Key> =
	K extends `${string}.${string}.${infer S extends Size}` ? S : 'md';

// The text before the first dot, or all of K when it has no dot.
type FirstPart<K extends string> = K extends `${infer P}.${string}` ? P : K;
