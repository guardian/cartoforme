import type {
	ExpressionFilterSpecification,
	FilterSpecification,
	LayerSpecification,
	SourceSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import type { RedesignArgs, RedesignEdit } from '../design/design';
import { withOp, type AnyEdit, type Look } from '../design/look';
import { Stack } from '../design/stack';
import { compile, type LayerGL } from '../gl/layer';
import { drawKey, stamp, type Renderable, type Rendered } from '../renderable';
import type { Theme, ThemeChanges } from '../theme';
import { filterOf, type FilterEdit, type Vocabulary } from './filter';
import { vocabularyOf, type SourceLayer } from './source';

export const plateKey: unique symbol = Symbol('plate');

export interface PlateInfo {
	readonly id: string | undefined;
	readonly filter: ExpressionFilterSpecification | undefined;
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
	 * Changes the theme of the plate. The changes apply after the changes of the groups around it.
	 */
	theme(changes: ThemeChanges): Plate<M, L, V> {
		const themes = [...(this.#bound.themes ?? []), changes];
		return new Plate({ ...this.#bound, themes }, this.#vocabulary);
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

	[plateKey](): PlateInfo {
		return { id: this.#bound.id, filter: this.#bound.filter };
	}
}

export const isPlate = (item: Renderable): item is Plate<unknown, string> =>
	item instanceof Plate;

interface Data {
	source: string;
	'source-layer'?: string;
	definition?: SourceSpecification;
}

interface Bound extends Look {
	data: Data;
	filter?: ExpressionFilterSpecification;
	themes?: readonly ThemeChanges[];
}

/**
 * A renderable that can change its look: a plate or a group.
 */
export interface Redesignable extends Renderable {
	redesign(fn: AnyEdit): Renderable;
}

export const isRedesignable = (item: Renderable): item is Redesignable =>
	'redesign' in item;

// A new source removes the filter of the old source.
export function bindSource<M, L extends string>(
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

function draw(bound: Bound, outer: Theme): Rendered[] {
	const { id, tools } = bound;
	const theme = (bound.themes ?? []).reduce((t, c) => t.extend(c), outer);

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
