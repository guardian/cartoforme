import { genericMethods, type Vocabulary } from './filter';

const vocabularyKey: unique symbol = Symbol('vocabulary');

/**
 * A layer of a vector source, with its filter methods.
 */
export interface SourceLayer<V extends Vocabulary = Vocabulary> {
	readonly source: string;
	readonly 'source-layer': string;
	readonly [vocabularyKey]: V;
}

/**
 * Makes a source. Each source layer has filter methods, by name. A plate on the source layer can
 * use them in `filter`, next to the generic filter methods.
 */
export function source<S extends Record<string, Vocabulary>>(
	name: string,
	layers: S,
): { readonly [K in keyof S]: SourceLayer<S[K]> } {
	const entries = Object.entries(layers).map(([layer, vocabulary]) => {
		const clash = Object.keys(vocabulary).find((method) =>
			genericMethods.includes(method),
		);

		if (clash !== undefined) {
			throw new Error(
				`The filter method "${clash}" of "${layer}" has the name of a generic filter method.`,
			);
		}

		return [
			layer,
			{ source: name, 'source-layer': layer, [vocabularyKey]: vocabulary },
		];
	});

	// The entries are made from the keys of `layers`.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return Object.fromEntries(entries) as {
		readonly [K in keyof S]: SourceLayer<S[K]>;
	};
}

export const vocabularyOf = <V extends Vocabulary>(layer: SourceLayer<V>): V =>
	layer[vocabularyKey];
