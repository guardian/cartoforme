import type { LayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import { drawKey, type Renderable, type Rendered } from './renderable';
import type { Spec, Theme } from './theme';
export type LayerType = LayerSpecification['type'];

/** Part of a GL layer. */
export type LayerPart<T extends LayerType = LayerType> = Partial<
	Extract<LayerSpecification, { type: T }>
>;

/** A whole layer before render. */
export interface LayerGL {
	readonly type: LayerType;
	readonly paint: Readonly<Record<string, unknown>>;
	readonly layout: Readonly<Record<string, unknown>>;
	readonly [key: string]: unknown;
}

/** Makes the raw layers of a theme: GL, or GL made from the theme of the render. */
export interface LayerFactory<S extends Spec> {
	(
		gl: LayerSpecification | ((theme: Theme<S>) => LayerSpecification),
	): Renderable;
}

export const layerFor =
	<S extends Spec>(theme: Theme<S>): LayerFactory<S> =>
	(gl) => {
		const make = (using: Theme<S>): LayerSpecification => {
			const spec = typeof gl === 'function' ? gl(using) : gl;
			return compile({
				...spec,
				paint: spec.paint ?? {},
				layout: spec.layout ?? {},
			});
		};
		const raw = {
			render: () => [make(theme)],
			// A group draws its children with its own theme.
			[drawKey]: (using: Theme<S>): Rendered[] => [
				{ gl: make(using), name: undefined, path: '' },
			],
		};
		return raw;
	};

const order = [
	'id',
	'type',
	'source',
	'source-layer',
	'filter',
	'minzoom',
	'maxzoom',
];

export function compile(gl: LayerGL): LayerSpecification {
	const { type, paint, layout, metadata, ...rest } = gl;
	const result: Record<string, unknown> = {};

	for (const key of order) {
		if (rest[key] !== undefined) {
			result[key] = rest[key];
		}
	}
	result.type = type;
	for (const [key, value] of Object.entries(rest)) {
		if (!order.includes(key)) {
			result[key] = value;
		}
	}
	if (Object.keys(layout).length > 0) {
		result.layout = layout;
	}
	if (Object.keys(paint).length > 0) {
		result.paint = paint;
	}
	if (metadata !== undefined) {
		result.metadata = metadata;
	}

	// The checks above make a whole layer, but TypeScript cannot follow them.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return result as unknown as LayerSpecification;
}
