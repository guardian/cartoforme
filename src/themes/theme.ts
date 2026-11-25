import type { SymbolLayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import {
	color as stockColor,
	type ColorKey as StockColorKey,
} from '../tokens/color';
import { font as stockFont, type FontKey } from '../tokens/font';
import { palette, type PaletteHex, type PaletteKey } from '../tokens/palette';

/**
 * The colour roles of a theme. Add a role with module augmentation. Then each theme made with
 * `extend` from a preset must give the role a value.
 */
export interface Colors extends Record<StockColorKey, ColorInput> {}

export type ColorKey = keyof Colors & string;

/** Settings for the whole basemap. Marks use them. Tools override them. */
export interface Options {
	/** The text of every label. */
	textField: NonNullable<
		NonNullable<SymbolLayerSpecification['layout']>['text-field']
	>;
	/** When `false`, each ramp of `visibility.opacity` becomes its highest value. */
	fade: boolean;
}

/** A palette key, with an optional opacity in percent after a slash, or a raw colour. */
export type ColorInput =
	| PaletteKey
	| `${PaletteKey}/${number}`
	| `#${string}`
	| `rgb${string}`
	| `hsl${string}`;

export type Family = 'sans' | 'headline' | 'egyptian';

/** A family, then an optional weight: `'sans.bold'`. */
export type FaceKey = Exclude<FontKey, `${string}.${string}.${string}`>;

export type SizeKey = 'sm' | 'md' | 'lg' | 'xl';

export type HaloKey = 'thin' | 'medium' | 'thick';

export interface Overrides {
	color?: Partial<Record<ColorKey, ColorInput>>;
	font?: Partial<Record<Family, { letterSpacing?: number }>>;
	options?: Partial<Options>;
}

type AddedColorKey = Exclude<ColorKey, StockColorKey>;

// A theme made from a preset must give a value to each colour role that the consumer added.
type PresetOverrides = [AddedColorKey] extends [never]
	? Overrides
	: Overrides & { color: Record<AddedColorKey, ColorInput> };

export interface FontLayout {
	layout: {
		'text-font': [string];
		'text-size': number;
		'text-letter-spacing': number;
	};
}

export interface HaloPaint {
	paint: {
		'text-halo-color': string;
		'text-halo-width': number;
		'text-halo-blur': number;
	};
}

export interface Theme {
	readonly mode: 'light';
	readonly options: Readonly<Options>;
	/** The hex value of a palette colour. */
	palette<K extends PaletteKey>(key: K): PaletteHex<K>;
	/** The colour of a map role in this theme. */
	color(key: ColorKey): string;
	/** The `text-font`, `text-size` and `text-letter-spacing` of a font: `'sans.bold.lg'`. */
	font(key: FontKey): FontLayout;
	/** A text size in px. `sm` 12, `md` 14, `lg` 16, `xl` 18. */
	size(key: SizeKey): number;
	/** The halo paint of a text label. `thin` 1px, `medium` 1.4px, `thick` 2px. */
	halo(key?: HaloKey): HaloPaint;
	/** A new theme with some values changed. This theme does not change. */
	extend(overrides: Overrides): Theme;
}

export interface Preset extends Omit<Theme, 'extend'> {
	extend(overrides: PresetOverrides): Theme;
}

const sizes = { sm: 12, md: 14, lg: 16, xl: 18 } as const;
const haloWidths = { thin: 1, medium: 1.4, thick: 2 } as const;

const defaults: Options = { textField: ['get', 'name'], fade: true };

function make(mode: 'light', overrides: Overrides): Theme {
	const options = { ...defaults, ...overrides.options };

	const color = (key: ColorKey): string => {
		const input = overrides.color?.[key];
		if (input !== undefined) {
			return resolve(input);
		}
		try {
			// A key that is not in the stock table is a role that the consumer added.
			return stockColor(key as StockColorKey, { mode });
		} catch {
			throw new Error(
				`The theme has no colour "${key}". Give it a value with \`extend\`.`,
			);
		}
	};

	const font = (key: FontKey): FontLayout => {
		const { layout } = stockFont(key, { mode });
		const [family = ''] = key.split('.');
		const letterSpacing = overrides.font?.[family as Family]?.letterSpacing;
		return {
			layout: {
				'text-font': layout['text-font'],
				'text-size': layout['text-size'],
				'text-letter-spacing': letterSpacing ?? layout['text-letter-spacing'],
			},
		};
	};

	return {
		mode,
		options,
		palette,
		color,
		font,
		size: (key) => sizes[key],
		halo: (key = 'medium') => ({
			paint: {
				'text-halo-color': color('halo'),
				'text-halo-width': haloWidths[key],
				'text-halo-blur': 1,
			},
		}),
		extend: (next) =>
			make(mode, {
				color: { ...overrides.color, ...next.color },
				font: { ...overrides.font, ...next.font },
				options: { ...overrides.options, ...next.options },
			}),
	};
}

function resolve(input: ColorInput): string {
	if (
		input.startsWith('#') ||
		input.startsWith('rgb') ||
		input.startsWith('hsl')
	) {
		return input;
	}
	const [base, percent] = input.split('/');
	const hex = palette(base as PaletteKey);
	if (hex === undefined) {
		throw new Error(`Unknown palette colour "${base}"`);
	}
	if (percent === undefined) {
		return hex;
	}
	const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
	return `rgba(${r}, ${g}, ${b}, ${Number(percent) / 100})`;
}

export const light: Preset = make('light', {});
