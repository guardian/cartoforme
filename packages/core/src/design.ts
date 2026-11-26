import type {
	ExpressionFilterSpecification,
	FilterSpecification,
	LayerSpecification,
	SourceSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { filterOf, type Filter, type Vocabulary } from './filter';
import { compile, type LayerGL, type LayerType } from './layer';
import { drawKey, stamp, type Renderable, type Rendered } from './renderable';
import { vocabularyOf, type SourceLayer } from './source';
import { Stack } from './stack';
import type { Theme } from './theme';
import type { Change, Methods } from './tool';

/**
 * A change to the filter of a plate. GL replaces the filter. A function gets the filter and returns a new one.
 */
export type FilterEdit<V extends Vocabulary = {}> =
	| ExpressionFilterSpecification
	| ((filter: Filter<V>) => Filter<V>);

/**
 * The tools of a design, by name.
 */
export type Tools = Record<string, Methods>;

/**
 * What `redesign` gives to its function: the tools of the design, and the layer.
 */
export interface RedesignArgs<M = {}, L extends string = string> {
	/**
	 * A design with one layer has no layer name.
	 */
	readonly layer: { readonly name: L | undefined; readonly type: LayerType };

	readonly tools: M;

	/**
	 * The theme of the render.
	 */
	readonly theme: Theme;
}

/**
 * Gives the changes to a layer: GL, method calls, or lists of these. The changes apply in order.
 * The function runs one time for each layer, each time the plate renders.
 */
export type RedesignEdit<M = {}, L extends string = string> = (
	args: RedesignArgs<M, L>,
) => Change;

/**
 * The look of a map feature, with no data. A design draws nothing. `source` makes it a plate.
 */
export class Design<M, L extends string> {
	readonly #look: Look;

	constructor(look: Look) {
		this.#look = look;
	}

	/**
	 * Changes the look of each layer. To change only some layers, test `layer` in the function.
	 */
	redesign(fn: RedesignEdit<M, L>): Design<M, L> {
		return new Design(withOp(this.#look, { redesign: fn }));
	}

	/**
	 * The GL id, or the prefix of the GL ids of a design with named layers.
	 */
	id(id: string): Design<M, L> {
		return new Design({ ...this.#look, id });
	}

	/**
	 * Makes a plate that draws a layer of a `source`.
	 */
	source<V extends Vocabulary>(layer: SourceLayer<V>): Plate<M, L, V>;
	/**
	 * Makes a plate that draws a source, and a source layer if the source has layers. These are GL names.
	 */
	source(name: string, sourceLayer?: string): Plate<M, L, {}>;
	source(
		layer: SourceLayer | string,
		sourceLayer?: string,
	): Plate<M, L, Vocabulary> {
		return bindSource(this.#look, layer, sourceLayer);
	}

	/**
	 * Keeps only these layers.
	 */
	pick<const P extends L>(...names: [P, ...P[]]): Design<M, P> {
		return new Design(withOp(this.#look, { pick: names }));
	}
}

/**
 * A design with data: the look of a map feature, and the data that it draws.
 */
export class Plate<
	M,
	L extends string,
	V extends Vocabulary = {},
> implements Renderable {
	readonly #bound: Bound;
	readonly #vocabulary: V;

	constructor(bound: Bound, vocabulary: V) {
		this.#bound = bound;
		this.#vocabulary = vocabulary;
	}

	/**
	 * Changes the look of each layer. To change only some layers, test `layer` in the function.
	 */
	redesign(fn: RedesignEdit<M, L>): Plate<M, L, V> {
		return new Plate(withOp(this.#bound, { redesign: fn }), this.#vocabulary);
	}

	/**
	 * The GL id, or the prefix of the GL ids of a plate with named layers.
	 */
	id(id: string): Plate<M, L, V> {
		return new Plate({ ...this.#bound, id }, this.#vocabulary);
	}

	/**
	 * Changes the data to a layer of a `source`. This removes the filter.
	 */
	source<W extends Vocabulary>(layer: SourceLayer<W>): Plate<M, L, W>;
	/**
	 * Changes the data to a source, and a source layer if the source has layers. These are GL names. This removes the filter.
	 */
	source(name: string, sourceLayer?: string): Plate<M, L, {}>;
	source(
		layer: SourceLayer | string,
		sourceLayer?: string,
	): Plate<M, L, Vocabulary> {
		return bindSource(this.#bound, layer, sourceLayer);
	}

	/**
	 * Changes which features the plate draws. The filter of each layer, if it has one, applies after this filter.
	 */
	filter(edit: FilterEdit<V>): Plate<M, L, V> {
		const filter =
			typeof edit === 'function'
				? edit(filterOf(this.#bound.filter, this.#vocabulary)).value
				: edit;
		return new Plate({ ...this.#bound, filter }, this.#vocabulary);
	}

	/**
	 * Keeps only these layers.
	 */
	pick<const P extends L>(...names: [P, ...P[]]): Plate<M, P, V> {
		return new Plate(withOp(this.#bound, { pick: names }), this.#vocabulary);
	}

	/**
	 * Makes the GL layers in a theme. The plate must have an `id`.
	 */
	render(theme: Theme): LayerSpecification[] {
		return draw(this.#bound, theme).map(stamp);
	}

	[drawKey](theme: Theme): Rendered[] {
		return draw(this.#bound, theme);
	}
}

/**
 * Makes a design from its tools and its layer. The first GL of the layer must give its `type`.
 */
export function design<M extends Tools>(
	tools: M,
	layer: RedesignEdit<M>,
): Design<M, never>;

/**
 * The layers are in the order of their names. The GL id of each is the id of the plate, then `-`, then the name.
 */
export function design<M extends Tools, N extends string>(
	tools: M,
	layers: Record<N, RedesignEdit<M>>,
): Design<M, N>;
export function design(
	tools: Tools,
	layers: AnyEdit | Record<string, AnyEdit>,
): Design<Tools, string> {
	const entries: [string | undefined, AnyEdit][] =
		typeof layers === 'function'
			? [[undefined, layers]]
			: Object.entries(layers);

	return new Design({ tools, layers: entries, ops: [] });
}

// A `RedesignEdit` of any tools and layer names. The tools of a design are of one type, and the
// edits of its plates all take that type. So `draw` can give each edit the tools of its design.
export type AnyEdit = RedesignEdit<never, never>;

type Op = { redesign: AnyEdit } | { pick: readonly string[] };

interface Data {
	source: string;
	'source-layer'?: string;
	definition?: SourceSpecification;
}

interface Look {
	id?: string;
	tools: Tools;
	layers: readonly [string | undefined, AnyEdit][];
	ops: readonly Op[];
}

interface Bound extends Look {
	data: Data;
	filter?: ExpressionFilterSpecification;
}

/**
 * A renderable that can change its look: a plate or a group.
 */
export interface Redesignable extends Renderable {
	redesign(fn: AnyEdit): Renderable;
}

export const isRedesignable = (item: Renderable): item is Redesignable =>
	'redesign' in item;

const withOp = <L extends Look>(state: L, op: Op): L => ({
	...state,
	ops: [...state.ops, op],
});

// A new source removes the filter of the old source.
function bindSource<M, L extends string>(
	look: Look,
	layer: SourceLayer | string,
	sourceLayer?: string,
): Plate<M, L, Vocabulary> {
	if (typeof layer === 'string') {
		const data = { source: layer, 'source-layer': sourceLayer };
		return new Plate({ ...look, data, filter: undefined }, {});
	}

	const data = {
		source: layer.source,
		'source-layer': layer['source-layer'],
		definition: layer.definition,
	};
	return new Plate({ ...look, data, filter: undefined }, vocabularyOf(layer));
}

function draw(bound: Bound, theme: Theme): Rendered[] {
	const { id, tools } = bound;

	if (id === undefined) {
		throw new Error('A plate has no `id`. Give it with `id`.');
	}

	const redesign = (stack: Stack, fn: AnyEdit) => {
		// The type is read late, because the first GL of a new layer gives it.
		const layer = {
			name: stack.name,
			get type() {
				return stack.type;
			},
		};

		// The tools are the tools that this edit was written for.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		stack.apply(fn({ layer, tools, theme } as RedesignArgs<never, never>));
	};

	let stacks = bound.layers.map(([name, fn]) => {
		const stack = new Stack(name, theme);
		redesign(stack, fn);
		return stack;
	});

	for (const op of bound.ops) {
		if ('pick' in op) {
			stacks = stacks.filter(
				(stack) => stack.name !== undefined && op.pick.includes(stack.name),
			);
		} else {
			for (const stack of stacks) {
				redesign(stack, op.redesign);
			}
		}
	}

	return stacks.map((stack) => ({
		gl: compile(bind(stack.gl, stack.name, id, bound)),
		name: stack.name,
		path: '',
		theme,
		source: bound.data.definition,
	}));
}

function bind(
	gl: LayerGL,
	name: string | undefined,
	id: string,
	bound: Bound,
): LayerGL {
	const layerFilter = gl.filter as FilterSpecification | undefined;
	const plateFilter = bound.filter;
	const filter =
		layerFilter !== undefined && plateFilter !== undefined
			? ['all', plateFilter, layerFilter]
			: (layerFilter ?? plateFilter);

	return {
		...gl,
		id: name === undefined ? id : `${id}-${name}`,
		source: bound.data.source,
		'source-layer': bound.data['source-layer'],
		filter,
	};
}
