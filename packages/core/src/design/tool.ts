import type { LayerGL, LayerPart, LayerType } from '../gl/layer';
import type { Theme } from '../theme';

/**
 * A change to one layer: GL to put on top, a method with its arguments, a list of these, or nothing.
 * `false` is nothing, so `layer.name === 'casing' && change` changes only the casing.
 */
export type Change = LayerPart | Modify | false | undefined | readonly Change[];

/**
 * One layer of a style, as a method sees it.
 */
export interface LayerView {
	readonly name: string | undefined;

	readonly type: LayerType;

	/**
	 * The theme of the render.
	 */
	readonly theme: Theme;

	/**
	 * The GL of the layer, as the changes before the method made it. Paint and layout values can be `zoom` values.
	 */
	readonly gl: LayerGL;
}

/**
 * A method with its arguments.
 */
export type Modify = (layer: LayerView) => Change;

export type Methods = Record<string, (...args: never[]) => Modify>;

/**
 * The methods of a tool, from the arguments of each. Each method gives a `Modify`.
 */
export type Tool<A extends Record<string, unknown[]>> = {
	readonly [K in keyof A]: (...args: A[K]) => Modify;
};

/**
 * Makes a tool: a group of methods that designs can use. Each method gets its arguments, then is called
 * one time for each layer that it can change. It returns `methods` as they are.
 */
// The type keeps only the arguments of each method. With the exact GL that each method returns, the
// types of plates and groups become too large for a declaration file.
export function tool<M extends Methods>(
	methods: M,
): Tool<{ [K in keyof M]: Parameters<M[K]> }> {
	return methods;
}
