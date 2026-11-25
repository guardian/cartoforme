import type { LayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import type { GuardianTheme as Theme } from '../themes';
export type LayerType = LayerSpecification['type'];

type Spec<T extends LayerType> = Extract<LayerSpecification, { type: T }>;

/** Part of a GL layer. */
export type LayerPart<T extends LayerType = LayerType> = T extends LayerType
	? Partial<Omit<Spec<T>, 'paint' | 'layout'>> & {
			paint?: NonNullable<Spec<T>['paint']>;
			layout?: NonNullable<Spec<T>['layout']>;
		}
	: never;

/** A whole layer before render. */
export interface LayerGL {
	readonly type: LayerType;
	readonly paint: Readonly<Record<string, unknown>>;
	readonly layout: Readonly<Record<string, unknown>>;
	readonly [key: string]: unknown;
}

export interface Layer {
	/** Makes the GL layer in a theme. */
	render(theme: Theme): LayerSpecification[];
}

/** A layer of the consumer's own: GL, or GL made from the theme of the render. */
export function layer(
	gl: LayerSpecification | ((theme: Theme) => LayerSpecification),
): Layer {
	return {
		render: (theme) => {
			const spec = typeof gl === 'function' ? gl(theme) : gl;
			return [
				compile({
					...spec,
					paint: spec.paint ?? {},
					layout: spec.layout ?? {},
				}),
			];
		},
	};
}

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
