import type { LayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import type { Theme } from './theme';

/**
 * A thing that makes GL layers: a plate, a group, or a raw layer.
 */
export interface Renderable {
	/**
	 * Makes the GL layers. A renderable of the consumer can ignore the theme.
	 */
	render(theme: Theme): LayerSpecification[];
}

/**
 * One GL layer, as a `post` function of a group sees it.
 */
export interface Rendered {
	readonly gl: LayerSpecification;

	/**
	 * The name of the layer in its design, such as `'casing'`. A design with one layer has no name.
	 */
	readonly name: string | undefined;

	/**
	 * The path of the plate in the group, such as `'surface.minor'`.
	 */
	readonly path: string;
}

export const drawKey: unique symbol = Symbol('draw');

interface Drawable {
	[drawKey](theme: Theme): Rendered[];
}

const isDrawable = (item: Renderable): item is Renderable & Drawable =>
	drawKey in item;

// The consumer can give a renderable of their own. Its layers have no name and no path.
export function drawOf(item: Renderable, theme: Theme): Rendered[] {
	if (isDrawable(item)) {
		return item[drawKey](theme);
	}

	return item.render(theme).map((gl) => ({ gl, name: undefined, path: '' }));
}
