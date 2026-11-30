import {
	layer as rawLayer,
	type LayerInput,
	type Renderable,
	type SourceLayer,
	type Theme,
} from 'cartoforme-core';
import { protomaps } from './source';

type Layers = typeof protomaps;

type VocabularyOf<K extends keyof Layers> =
	Layers[K] extends SourceLayer<infer V> ? V : never;

type Without<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/**
 * GL for a layer of the Protomaps tiles. `source` is set for you, and `filter` can be a function
 * of the filter methods of the `source-layer`.
 */
export type ProtomapsLayer<K extends keyof Layers> = Without<
	LayerInput<VocabularyOf<K>>,
	'source' | 'source-layer'
> & { 'source-layer': K };

/**
 * Makes a layer of the Protomaps tiles, as `layer` of the toolkit does.
 */
export function layer<K extends keyof Layers>(
	gl: ProtomapsLayer<K> | ((theme: Theme) => ProtomapsLayer<K>),
): Renderable {
	return rawLayer((theme) => {
		const { 'source-layer': name, ...rest } =
			typeof gl === 'function' ? gl(theme) : gl;
		// The type above has no `source`, so a `source` of the toolkit is added to what remains.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		return { ...rest, source: protomaps[name] } as unknown as LayerInput<
			VocabularyOf<K>
		>;
	});
}
