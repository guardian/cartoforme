import type {
	ExpressionFilterSpecification,
	FilterSpecification,
	LayerSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { filterOf, type Filter, type Vocabulary } from './filter';
import { compile, type LayerGL, type LayerType } from './layer';
import { drawKey, type Renderable, type Rendered } from './renderable';
import { vocabularyOf, type SourceLayer } from './source';
import { Stack } from './stack';
import type { Spec, Theme } from './theme';
import type { Change, Methods } from './tool';

/** A change to the filter of a mark. GL replaces the filter. A function gets the filter and returns a new one. */
export type FilterEdit<V extends Vocabulary = {}> =
	| ExpressionFilterSpecification
	| ((filter: Filter<V>) => Filter<V>);

/** The tools of a design, by name. */
export type Tools<S extends Spec> = Record<string, Methods<S>>;

/** What `style` gives to its function: the tools of the design, and the layer. */
export interface StyleArgs<S extends Spec, M = {}, L extends string = string> {
	/** A design with one layer has no layer name. */
	readonly layer: { readonly name: L | undefined; readonly type: LayerType };
	readonly tools: M;
	/** The theme of the render. */
	readonly theme: Theme<S>;
}

/**
 * Gives the changes to a layer: GL, method calls, or lists of these. The changes apply in order.
 * The function runs one time for each layer, each time the mark renders.
 */
export type StyleEdit<S extends Spec, M = {}, L extends string = string> = (
	args: StyleArgs<S, M, L>,
) => Change<S>;

/** The look of a map feature, with no data. A design draws nothing. `source` makes it a mark. */
export class Design<S extends Spec, M, L extends string> {
	readonly #look: Look<S>;

	constructor(look: Look<S>) {
		this.#look = look;
	}

	/** Changes the look of each layer. To change only some layers, test `layer` in the function. */
	style(fn: StyleEdit<S, M, L>): Design<S, M, L> {
		return new Design(withOp(this.#look, { style: fn }));
	}

	/** The GL id, or the prefix of the GL ids of a design with named layers. */
	id(id: string): Design<S, M, L> {
		return new Design({ ...this.#look, id });
	}

	/** Makes a mark that draws a layer of a `source`. */
	source<V extends Vocabulary>(layer: SourceLayer<V>): Mark<S, M, L, V>;
	/** Makes a mark that draws a source, and a source layer if the source has layers. These are GL names. */
	source(name: string, sourceLayer?: string): Mark<S, M, L, {}>;
	source(
		layer: SourceLayer | string,
		sourceLayer?: string,
	): Mark<S, M, L, Vocabulary> {
		return bindSource(this.#look, layer, sourceLayer);
	}

	/** Keeps only these layers. */
	pick<const P extends L>(...names: [P, ...P[]]): Design<S, M, P> {
		return new Design(withOp(this.#look, { pick: names }));
	}
}

/** A design with data: the look of a map feature, and the data that it draws. */
export class Mark<
	S extends Spec,
	M,
	L extends string,
	V extends Vocabulary = {},
> implements Renderable {
	readonly #bound: Bound<S>;
	readonly #vocabulary: V;

	constructor(bound: Bound<S>, vocabulary: V) {
		this.#bound = bound;
		this.#vocabulary = vocabulary;
	}

	/** Changes the look of each layer. To change only some layers, test `layer` in the function. */
	style(fn: StyleEdit<S, M, L>): Mark<S, M, L, V> {
		return new Mark(withOp(this.#bound, { style: fn }), this.#vocabulary);
	}

	/** The GL id, or the prefix of the GL ids of a mark with named layers. */
	id(id: string): Mark<S, M, L, V> {
		return new Mark({ ...this.#bound, id }, this.#vocabulary);
	}

	/** Changes the data to a layer of a `source`. This removes the filter. */
	source<W extends Vocabulary>(layer: SourceLayer<W>): Mark<S, M, L, W>;
	/** Changes the data to a source, and a source layer if the source has layers. These are GL names. This removes the filter. */
	source(name: string, sourceLayer?: string): Mark<S, M, L, {}>;
	source(
		layer: SourceLayer | string,
		sourceLayer?: string,
	): Mark<S, M, L, Vocabulary> {
		return bindSource(this.#bound, layer, sourceLayer);
	}

	/** Changes which features the mark draws. The filter of each layer, if it has one, applies after this filter. */
	filter(edit: FilterEdit<V>): Mark<S, M, L, V> {
		const filter =
			typeof edit === 'function'
				? edit(filterOf(this.#bound.filter, this.#vocabulary)).value
				: edit;
		return new Mark({ ...this.#bound, filter }, this.#vocabulary);
	}

	/** Keeps only these layers. */
	pick<const P extends L>(...names: [P, ...P[]]): Mark<S, M, P, V> {
		return new Mark(withOp(this.#bound, { pick: names }), this.#vocabulary);
	}

	/** Makes the GL layers in a theme. The mark must have an `id`. */
	render(): LayerSpecification[] {
		return draw(this.#bound, this.#bound.theme).map(({ gl }) => gl);
	}

	[drawKey](theme: Theme<S>): Rendered[] {
		return draw(this.#bound, theme);
	}
}

/** Makes a design from its tools and its layer. The first GL of the layer must give its `type`. */
/** Makes the designs of a theme. */
export interface DesignFactory<S extends Spec> {
	<M extends Tools<S>>(tools: M, layer: StyleEdit<S, M>): Design<S, M, never>;
	<M extends Tools<S>, N extends string>(
		tools: M,
		layers: Record<N, StyleEdit<S, M>>,
	): Design<S, M, N>;
}

/** Makes the `design` factory of a theme. */
export function designFor<S extends Spec>(theme: Theme<S>): DesignFactory<S> {
	/** Makes a design from its tools and its layer. The first GL of the layer must give its `type`. */
	function design<M extends Tools<S>>(
		tools: M,
		layer: StyleEdit<S, M>,
	): Design<S, M, never>;
	/** The layers are in the order of their names. The GL id of each is the id of the mark, then `-`, then the name. */
	function design<M extends Tools<S>, N extends string>(
		tools: M,
		layers: Record<N, StyleEdit<S, M>>,
	): Design<S, M, N>;
	function design(
		tools: Tools<S>,
		layers: AnyEdit<S> | Record<string, AnyEdit<S>>,
	): Design<S, Tools<S>, string> {
		const entries: [string | undefined, AnyEdit<S>][] =
			typeof layers === 'function'
				? [[undefined, layers]]
				: Object.entries(layers);
		return new Design({ theme, tools, layers: entries, ops: [] });
	}
	return design;
}

// A `StyleEdit` of any tools and layer names. The tools of a design are of one type, and the
// edits of its marks all take that type. So `draw` can give each edit the tools of its design.
export type AnyEdit<S extends Spec> = StyleEdit<S, never, never>;

type Op<S extends Spec> = { style: AnyEdit<S> } | { pick: readonly string[] };

interface Data {
	source: string;
	'source-layer'?: string;
}

interface Look<S extends Spec> {
	theme: Theme<S>;
	id?: string;
	tools: Tools<S>;
	layers: readonly [string | undefined, AnyEdit<S>][];
	ops: readonly Op<S>[];
}

interface Bound<S extends Spec> extends Look<S> {
	data: Data;
	filter?: ExpressionFilterSpecification;
}

/** A renderable that can change its look: a mark or a group. */
export interface Styleable<S extends Spec> extends Renderable {
	style(fn: AnyEdit<S>): Renderable;
}

export const isStyleable = <S extends Spec>(
	item: Renderable,
): item is Styleable<S> => 'style' in item;

const withOp = <S extends Spec, L extends Look<S>>(
	state: L & Look<S>,
	op: Op<S>,
): L => ({
	...state,
	ops: [...state.ops, op],
});

// A new source removes the filter of the old source.
function bindSource<S extends Spec, M, L extends string>(
	look: Look<S>,
	layer: SourceLayer | string,
	sourceLayer?: string,
): Mark<S, M, L, Vocabulary> {
	if (typeof layer === 'string') {
		const data = { source: layer, 'source-layer': sourceLayer };
		return new Mark({ ...look, data, filter: undefined }, {});
	}
	const data = { source: layer.source, 'source-layer': layer['source-layer'] };
	return new Mark({ ...look, data, filter: undefined }, vocabularyOf(layer));
}

function draw<S extends Spec>(bound: Bound<S>, theme: Theme<S>): Rendered[] {
	const { id, tools } = bound;
	if (id === undefined) {
		throw new Error('A mark has no `id`. Give it with `id`.');
	}
	const style = (stack: Stack<S>, fn: AnyEdit<S>) => {
		// The type is read late, because the first GL of a new layer gives it.
		const layer = {
			name: stack.name,
			get type() {
				return stack.type;
			},
		};
		// The tools are the tools that this edit was written for.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		stack.apply(fn({ layer, tools, theme } as StyleArgs<S, never, never>));
	};

	let stacks = bound.layers.map(([name, fn]) => {
		const stack = new Stack<S>(name, theme);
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
	return stacks.map((stack) => ({
		gl: compile(bind(stack.gl, stack.name, id, bound)),
		name: stack.name,
		path: '',
	}));
}

function bind<S extends Spec>(
	gl: LayerGL,
	name: string | undefined,
	id: string,
	bound: Bound<S>,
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
