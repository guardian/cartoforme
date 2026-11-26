import type { LayerType } from '../gl/layer';
import type { Vocabulary } from '../plate/filter';
import { bindSource, type Plate } from '../plate/plate';
import type { SourceLayer } from '../plate/source';
import type { Theme } from '../theme';
import { withOp, type AnyEdit, type Look, type Tools } from './look';
import type { Change } from './tool';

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
