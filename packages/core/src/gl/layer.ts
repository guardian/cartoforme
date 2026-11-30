import type {
	LayerSpecification,
	SourceSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { filterOf, type FilterEdit, type Vocabulary } from '../plate/filter';
import { vocabularyOf, type SourceLayer } from '../plate/source';
import { drawKey, type Renderable, type Rendered } from '../renderable';
import type { Theme } from '../theme';
export type LayerType = LayerSpecification['type'];

/**
 * Part of a GL layer.
 */
export type LayerPart<T extends LayerType = LayerType> = Partial<
	Extract<LayerSpecification, { type: T }>
>;

/**
 * A whole layer before render.
 */
export interface LayerGL {
	readonly type: LayerType;
	readonly paint: Readonly<Record<string, unknown>>;
	readonly layout: Readonly<Record<string, unknown>>;
	readonly [key: string]: unknown;
}

/**
 * A GL layer where `source` can be a source made with `source`, and `filter` can be a function.
 * A source gives the GL source and source layer, and the filter methods of its layer.
 */
export type LayerInput<V extends Vocabulary = {}> =
	LayerSpecification extends infer S
		? S extends unknown
			? Omit<S, 'source' | 'filter'> &
					('source' extends keyof S
						? { source: string | SourceLayer<V> }
						: {}) &
					('filter' extends keyof S ? { filter?: FilterEdit<V> } : {})
			: never
		: never;

/**
 * Makes a raw layer: GL, or GL made from the theme of the render. `source` can be a
 * `SourceLayer`, and `filter` can be a function of the filter of that source layer.
 */
export function layer<V extends Vocabulary = {}>(
	gl: LayerInput<V> | ((theme: Theme) => LayerInput<V>),
): Renderable {
	const make = (theme: Theme): Rendered => {
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		const input = (
			typeof gl === 'function' ? gl(theme) : gl
		) as LayerInput<Vocabulary>;
		const { spec, definition } = resolve(input);
		const compiled = compile({
			...spec,
			paint: spec.paint ?? {},
			layout: spec.layout ?? {},
		});
		return {
			gl: compiled,
			name: undefined,
			path: '',
			theme,
			source: definition,
		};
	};

	const raw = {
		render: (theme: Theme) => [make(theme).gl],
		// A group draws its children with its own theme.
		[drawKey]: (theme: Theme): Rendered[] => [make(theme)],
	};

	return raw;
}

interface Loose {
	source?: string | SourceLayer;
	filter?: FilterEdit;
	paint?: LayerSpecification['paint'];
	layout?: LayerSpecification['layout'];
	[key: string]: unknown;
}

function resolve(input: LayerInput<Vocabulary>): {
	spec: LayerSpecification & Loose;
	definition: SourceSpecification | undefined;
} {
	// `LayerInput` is a union of layer types, and this code treats them all the same way.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	const { source, filter, ...rest } = input as unknown as Loose;
	const spec: Record<string, unknown> = { ...rest };
	let definition: SourceSpecification | undefined;
	let vocabulary: Vocabulary = {};

	if (typeof source === 'object') {
		spec.source = source.source;
		if (source['source-layer'] !== undefined) {
			spec['source-layer'] = source['source-layer'];
		}
		definition = source.definition;
		vocabulary = vocabularyOf(source);
	} else if (source !== undefined) {
		spec.source = source;
	}

	if (typeof filter === 'function') {
		spec.filter = filter(filterOf(undefined, vocabulary)).value;
	} else if (filter !== undefined) {
		spec.filter = filter;
	}

	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return { spec: spec as unknown as LayerSpecification & Loose, definition };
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
