import type { RedesignEdit } from './design';
import type { Methods, Modify } from './tool';

/**
 * The tools of a design, by name. A tool is a group of methods, or one function.
 */
export type Tools = Record<string, Methods | ((...args: never[]) => Modify)>;

// A `RedesignEdit` of any tools and layer names. The tools of a design are of one type, and the
// edits of its plates all take that type. So `draw` can give each edit the tools of its design.
export type AnyEdit = RedesignEdit<never, never>;

export type Op = { redesign: AnyEdit } | { pick: readonly string[] };

export interface Look {
	id?: string;
	tools: Tools;
	layers: readonly [string | undefined, AnyEdit][];
	ops: readonly Op[];
}

export const withOp = <L extends Look>(state: L, op: Op): L => ({
	...state,
	ops: [...state.ops, op],
});
