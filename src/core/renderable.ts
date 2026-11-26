import type { LayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import type { Spec, Theme } from './theme';

/** A thing that makes GL layers: a mark, a group, or a raw layer. */
export interface Renderable {
	/** Makes the GL layers. A renderable of the consumer has no theme. */
	render(): LayerSpecification[];
}

/** One GL layer, as a `post` function of a group sees it. */
export interface Rendered {
	readonly gl: LayerSpecification;
	/** The name of the layer in its design, such as `'casing'`. A design with one layer has no name. */
	readonly name: string | undefined;
	/** The path of the mark in the group, such as `'surface.minor'`. */
	readonly path: string;
}

export const drawKey: unique symbol = Symbol('draw');

interface Drawable<S extends Spec> {
	[drawKey](theme: Theme<S>): Rendered[];
}

const isDrawable = <S extends Spec>(
	item: Renderable,
): item is Renderable & Drawable<S> => drawKey in item;

// The consumer can give a renderable of their own. Its layers have no name and no path.
export function drawOf<S extends Spec>(
	item: Renderable,
	theme: Theme<S>,
): Rendered[] {
	if (isDrawable<S>(item)) {
		return item[drawKey](theme);
	}
	return item.render().map((gl) => ({ gl, name: undefined, path: '' }));
}
