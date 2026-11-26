import type { SourceSpecification } from '@maplibre/maplibre-gl-style-spec';
import { genericMethods, type Vocabulary } from './filter';

const vocabularyKey: unique symbol = Symbol('vocabulary');

/**
 * The data of a plate: a source, a layer of the source if it has layers, and the filter methods of that data.
 */
export interface SourceLayer<V extends Vocabulary = Vocabulary> {
	readonly source: string;
	readonly 'source-layer'?: string;

	/**
	 * The GL definition of the source. The printers add it to their output.
	 */
	readonly definition: SourceSpecification;

	readonly [vocabularyKey]: V;
}

/**
 * Makes a source with no layers, such as a GeoJSON source.
 */
export function source(
	name: string,
	definition: SourceSpecification,
): SourceLayer<{}>;

/**
 * Makes a source with layers. Each source layer has filter methods, by name. A plate on the source
 * layer can use them in `filter`, next to the generic filter methods.
 */
export function source<S extends Record<string, Vocabulary>>(
	name: string,
	definition: SourceSpecification,
	layers: S,
): { readonly [K in keyof S]: SourceLayer<S[K]> };
export function source(
	name: string,
	definition: SourceSpecification,
	layers?: Record<string, Vocabulary>,
): SourceLayer | Record<string, SourceLayer> {
	if (layers === undefined) {
		return { source: name, definition, [vocabularyKey]: {} };
	}

	const entries = Object.entries(layers).map(([layer, vocabulary]) => {
		const clash = Object.keys(vocabulary).find((method) =>
			genericMethods.includes(method),
		);

		if (clash !== undefined) {
			throw new Error(
				`The filter method "${clash}" of "${layer}" has the name of a generic filter method.`,
			);
		}

		const sourceLayer: SourceLayer = {
			source: name,
			'source-layer': layer,
			definition,
			[vocabularyKey]: vocabulary,
		};

		return [layer, sourceLayer];
	});

	return Object.fromEntries(entries);
}

export const vocabularyOf = <V extends Vocabulary>(layer: SourceLayer<V>): V =>
	layer[vocabularyKey];
