import type { GuardianTheme as Theme } from '../themes';
import type { LayerGL, LayerPart, LayerType } from './layer';

/**
 * A change to one layer: GL to put on top, a method with its arguments, a list of these, or nothing.
 * `false` is nothing, so `layer.name === 'casing' && change` changes only the casing.
 */
export type Change = LayerPart | Modify | false | undefined | readonly Change[];

/** One layer of a style, as a method sees it. */
export interface LayerView {
	readonly name: string | undefined;
	readonly type: LayerType;
	/** The theme of the render. */
	readonly theme: Theme;
	/** The GL of the layer, as the changes before the method made it. Paint and layout values can be `zoom` values. */
	readonly gl: LayerGL;
}

/** A method with its arguments. */
export type Modify = (layer: LayerView) => Change;

export type Method = (...args: never[]) => Modify;
export type Methods = Record<string, Method>;

/** The methods of a tool, by the arguments of each. */
export type Tool<A extends Record<keyof A, unknown[]>> = {
	readonly [K in keyof A]: (...args: A[K]) => Modify;
};

type Arguments<M extends Methods> = { [K in keyof M]: Parameters<M[K]> };

/**
 * Makes a tool: a group of methods that designs can use. Each method gets its arguments, then is called
 * one time for each layer that it can change. It returns `methods` as they are.
 */
// The type keeps only the arguments of each method. With the exact GL that each method returns, the
// types of marks and groups become too large for a declaration file.
export function tool<M extends Methods>(methods: M): Tool<Arguments<M>> {
	// Each method of `M` takes the arguments that `Arguments` gives, and returns a `Modify`.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return methods as unknown as Tool<Arguments<M>>;
}
