import type {
	LayerSpecification,
	SourceSpecification,
} from '@maplibre/maplibre-gl-style-spec';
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
 * One GL layer, as a `finish` function of a group sees it.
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

	/**
	 * The theme that made the layer. Its resources give the glyphs and the sprites of the layer.
	 */
	readonly theme: Theme;

	/**
	 * The definition of the source of the layer, if its plate has one.
	 */
	readonly source?: SourceSpecification;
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

	return item
		.render(theme)
		.map((gl) => ({ gl, name: undefined, path: '', theme }));
}

export const pathKey = 'cartoform:path';
export const nameKey = 'cartoform:name';

/**
 * The GL of a layer, with its path and its name in `metadata`.
 */
export function stamp({ gl, name, path }: Rendered): LayerSpecification {
	const marks: Record<string, string> = {};

	if (path !== '') {
		marks[pathKey] = path;
	}

	if (name !== undefined) {
		marks[nameKey] = name;
	}

	if (Object.keys(marks).length === 0) {
		return gl;
	}

	const metadata =
		typeof gl.metadata === 'object' && gl.metadata !== null ? gl.metadata : {};

	return { ...gl, metadata: { ...metadata, ...marks } };
}

export function unique<T extends { readonly gl: LayerSpecification }>(
	layers: T[],
): T[] {
	const ids = new Set<string>();

	for (const { gl } of layers) {
		if (ids.has(gl.id)) {
			throw new Error(`More than one layer has the id "${gl.id}".`);
		}
		ids.add(gl.id);
	}

	return layers;
}
