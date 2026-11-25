import type {
	ExpressionFilterSpecification,
	FilterSpecification,
	LayerSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import type { GuardianTheme as Theme } from '../themes';
import { filterOf, type Filter, type Vocabulary } from './filter';
import { compile, type Layer, type LayerGL, type LayerType } from './layer';
import { vocabularyOf, type SourceLayer } from './source';
import { Stack } from './stack';
import type { Change, Methods } from './tool';

/** A change to the filter of a mark. GL replaces the filter. A function gets the filter and returns a new one. */
export type FilterEdit<V extends Vocabulary = {}> =
	| ExpressionFilterSpecification
	| ((filter: Filter<V>) => Filter<V>);

/** The tools of a design, by name. */
export type Tools = Record<string, Methods>;

/** The layer that a `style` function runs for. A design with one layer has no layer name. */
export type LayerInfo<L extends string = string> = [L] extends [never]
	? { readonly type: LayerType }
	: { readonly name: L; readonly type: LayerType };

/** What `style` gives to its function: the tools of the design, and the layer. */
export interface StyleArgs<M = {}, L extends string = string> {
	readonly layer: LayerInfo<L>;
	readonly tools: M;
	/** The theme of the render. */
	readonly theme: Theme;
}

/**
 * Gives the changes to a layer: GL, method calls, or lists of these. The changes apply in order.
 * The function runs one time for each layer, each time the mark renders.
 */
export type StyleEdit<M = {}, L extends string = string> = (
	args: StyleArgs<M, L>,
) => Change;

/** The look of a map feature, with no data. A design draws nothing. `source` makes it a mark. */
export interface Design<M, L extends string> {
	/** Changes the look of each layer. To change only some layers, test `layer` in the function. */
	style(fn: StyleEdit<M, L>): Design<M, L>;
	/** The GL id, or the prefix of the GL ids of a design with named layers. */
	id(id: string): Design<M, L>;
	/** Makes a mark that draws a layer of a `source`. */
	source<V extends Vocabulary>(layer: SourceLayer<V>): Mark<M, L, V>;
	/** Makes a mark that draws a source, and a source layer if the source has layers. These are GL names. */
	source(name: string, sourceLayer?: string): Mark<M, L, {}>;
	/** Keeps only these layers. */
	pick<const P extends L>(...names: [P, ...P[]]): Design<M, P>;
}

/** A design with data: the look of a map feature, and the data that it draws. */
export interface Mark<
	M,
	L extends string,
	V extends Vocabulary = {},
> extends Layer {
	/** Changes the look of each layer. To change only some layers, test `layer` in the function. */
	style(fn: StyleEdit<M, L>): Mark<M, L, V>;
	/** The GL id, or the prefix of the GL ids of a mark with named layers. */
	id(id: string): Mark<M, L, V>;
	/** Changes the data to a layer of a `source`. This removes the filter. */
	source<W extends Vocabulary>(layer: SourceLayer<W>): Mark<M, L, W>;
	/** Changes the data to a source, and a source layer if the source has layers. These are GL names. This removes the filter. */
	source(name: string, sourceLayer?: string): Mark<M, L, {}>;
	/** Changes which features the mark draws. The filter of each layer, if it has one, applies after this filter. */
	filter(edit: FilterEdit<V>): Mark<M, L, V>;
	/** Keeps only these layers. */
	pick<const P extends L>(...names: [P, ...P[]]): Mark<M, P, V>;
	/** Makes the GL layers in a theme. The mark must have an `id`. */
	render(theme: Theme): LayerSpecification[];
}

/** Makes a design from its tools and its layer. The first GL of the layer must give its `type`. */
export function design<M extends Tools>(
	tools: M,
	layer: StyleEdit<M>,
): Design<M, never>;
/** The layers are in the order of their names. The GL id of each is the id of the mark, then `-`, then the name. */
export function design<M extends Tools, N extends string>(
	tools: M,
	layers: Record<N, StyleEdit<M>>,
): Design<M, N>;
export function design(
	tools: Tools,
	layers: StyleEdit<Tools> | Record<string, StyleEdit<Tools>>,
): object {
	const entries: [string | undefined, StyleEdit<Tools>][] =
		typeof layers === 'function'
			? [[undefined, layers]]
			: Object.entries(layers);
	return designOf({ tools, layers: entries, ops: [] });
}

type Op = { style: StyleEdit<Tools> } | { pick: readonly string[] };

interface Data {
	source: string;
	'source-layer'?: string;
}

interface Look {
	id?: string;
	tools: Tools;
	layers: readonly [string | undefined, StyleEdit<Tools>][];
	ops: readonly Op[];
}

interface Bound extends Look {
	data: Data;
	vocabulary: Vocabulary;
	filter?: ExpressionFilterSpecification;
}

type AnyDesign = Design<Tools, string>;
type AnyMark = Mark<Tools, string, Vocabulary>;

const withOp = <S extends Look>(state: S, op: Op): S => ({
	...state,
	ops: [...state.ops, op],
});

// A new source removes the filter of the old source.
const sourceOf =
	(look: Look) =>
	(layer: SourceLayer | string, sourceLayer?: string): AnyMark => {
		if (typeof layer === 'string') {
			return markOf({
				...look,
				data: { source: layer, 'source-layer': sourceLayer },
				vocabulary: {},
				filter: undefined,
			});
		}
		const data = {
			source: layer.source,
			'source-layer': layer['source-layer'],
		};
		return markOf({
			...look,
			data,
			vocabulary: vocabularyOf(layer),
			filter: undefined,
		});
	};

function designOf(look: Look): AnyDesign {
	return {
		style: (fn) => designOf(withOp(look, { style: fn })),
		id: (id) => designOf({ ...look, id }),
		// The overloads of `source` change the type of the filter methods. Inside, that changes nothing.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		source: sourceOf(look) as AnyDesign['source'],
		// After `pick`, the design has fewer layers. Inside, that changes no type.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		pick: <P extends string>(...names: [P, ...P[]]) =>
			designOf(withOp(look, { pick: names })) as unknown as Design<Tools, P>,
	};
}

function markOf(bound: Bound): AnyMark {
	return {
		style: (fn) => markOf(withOp(bound, { style: fn })),
		id: (id) => markOf({ ...bound, id }),
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		source: sourceOf(bound) as AnyMark['source'],
		filter: (edit) => {
			const value =
				typeof edit === 'function'
					? edit(filterOf(bound.filter, bound.vocabulary)).value
					: edit;
			return markOf({ ...bound, filter: value });
		},
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		pick: <P extends string>(...names: [P, ...P[]]) =>
			markOf(withOp(bound, { pick: names })) as unknown as Mark<
				Tools,
				P,
				Vocabulary
			>,
		render: (theme) => render(bound, theme),
	};
}

function render(bound: Bound, theme: Theme): LayerSpecification[] {
	const { id, tools } = bound;
	if (id === undefined) {
		throw new Error('A mark has no `id`. Give it with `id`.');
	}
	const style = (stack: Stack, fn: StyleEdit<Tools>) => {
		// The type is read late, because the first GL of a new layer gives it.
		const layer = {
			name: stack.name,
			get type() {
				return stack.type;
			},
		};
		// A design with one layer has no layer name, but the types of `StyleArgs` cannot show this inside.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		stack.apply(fn({ layer, tools, theme } as StyleArgs<Tools>));
	};

	let stacks = bound.layers.map(([name, fn]) => {
		const stack = new Stack(name, theme);
		style(stack, fn);
		return stack;
	});
	for (const op of bound.ops) {
		if ('pick' in op) {
			stacks = stacks.filter(
				(stack) => stack.name !== undefined && op.pick.includes(stack.name),
			);
		} else {
			for (const stack of stacks) {
				style(stack, op.style);
			}
		}
	}
	return stacks.map((stack) => compile(bind(stack.gl, stack.name, id, bound)));
}

function bind(
	gl: LayerGL,
	name: string | undefined,
	id: string,
	bound: Bound,
): LayerGL {
	const layerFilter = gl.filter as FilterSpecification | undefined;
	const markFilter = bound.filter;
	const filter =
		layerFilter !== undefined && markFilter !== undefined
			? ['all', markFilter, layerFilter]
			: (layerFilter ?? markFilter);

	return {
		...gl,
		id: name === undefined ? id : `${id}-${name}`,
		source: bound.data.source,
		'source-layer': bound.data['source-layer'],
		filter,
	};
}
