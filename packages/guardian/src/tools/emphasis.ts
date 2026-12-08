import type { Change, Modify } from '#core';

/**
 * The emphasis of a design: `tools.emphasis('subject')`. `none` keeps the look of the design.
 */
export type Emphasis<L extends string> = ((level: 'none' | L) => Modify) & {
	readonly levels: readonly ('none' | L)[];
};

/**
 * Makes the emphasis tool of a design from the change of each level.
 */
export function emphasis<L extends string>(
	changes: Record<L, Change>,
): Emphasis<L> {
	const known: Readonly<Record<string, Change>> = changes;

	const apply = (level: 'none' | L): Modify => {
		if (level !== 'none' && !(level in known)) {
			throw new Error(`The design has no "${level}" emphasis.`);
		}
		return () => (level === 'none' ? undefined : known[level]);
	};

	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	const levels = ['none', ...Object.keys(changes)] as ('none' | L)[];

	return Object.assign(apply, { levels });
}
