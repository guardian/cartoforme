import type { LayerGL, LayerPart, LayerType } from './layer';
import type { Spec, Theme } from './theme';

/**
 * A change to one layer: GL to put on top, a method with its arguments, a list of these, or nothing.
 * `false` is nothing, so `layer.name === 'casing' && change` changes only the casing.
 */
export type Change<S extends Spec> =
	| LayerPart
	| Modify<S>
	| false
	| undefined
	| readonly Change<S>[];

/** One layer of a style, as a method sees it. */
export interface LayerView<S extends Spec> {
	readonly name: string | undefined;
	readonly type: LayerType;
	/** The theme of the render. */
	readonly theme: Theme<S>;
	/** The GL of the layer, as the changes before the method made it. Paint and layout values can be `zoom` values. */
	readonly gl: LayerGL;
}

/** A method with its arguments. */
export type Modify<S extends Spec> = (layer: LayerView<S>) => Change<S>;

export type Method<S extends Spec> = (...args: never[]) => Modify<S>;
export type Methods<S extends Spec> = Record<string, Method<S>>;

/** The methods of a tool, by the arguments of each. */
export type Tool<S extends Spec, A extends Record<keyof A, unknown[]>> = {
	readonly [K in keyof A]: (...args: A[K]) => Modify<S>;
};

type Arguments<M> = {
	[K in keyof M]: M[K] extends (...args: infer A) => unknown ? A : never;
};

/** Makes tools for a theme. */
export interface ToolFactory<S extends Spec> {
	<M extends Methods<S>>(methods: M): Tool<S, Arguments<M>>;
}

/**
 * Makes a tool: a group of methods that designs can use. Each method gets its arguments, then is called
 * one time for each layer that it can change. It returns `methods` as they are.
 */
// The type keeps only the arguments of each method. With the exact GL that each method returns, the
// types of marks and groups become too large for a declaration file.
export function tool<S extends Spec, M extends Methods<S>>(
	methods: M,
): Tool<S, Arguments<M>> {
	// Each method of `M` takes the arguments that `Arguments` gives, and returns a `Modify`.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return methods as unknown as Tool<S, Arguments<M>>;
}
