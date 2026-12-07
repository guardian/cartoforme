import { type Rendered, type Value, mapOutputs, tool } from '#core';

// The methods know the layers of a road by name: `casing` and `fill`.
export const roads = tool({
	/**
	 * The width of the road in px. The casing is wider by `extra` px, or by the default amount.
	 */
	width:
		(width: Value<number>, extra?: number) =>
		({ name }) => ({
			paint: { 'line-width': name === 'casing' ? wider(width, extra) : width },
		}),
});

// By default, the extra width gets smaller as the road gets wider.
const wider = (width: Value<number>, extra?: number) =>
	mapOutputs(width, (w) => {
		if (typeof w === 'number') {
			return w + (extra ?? (3.2 * w) / (w + 6.4));
		}

		return extra === undefined
			? ['+', w, ['/', ['*', 3.2, w], ['+', w, 6.4]]]
			: ['+', w, extra];
	});

/**
 * Moves every casing down to where the first casing is, so that no casing draws over the fill of
 * another road and the roads join at junctions. The layers before the first casing stay below.
 */
export function casingsFirst(layers: Rendered[]): Rendered[] {
	const start = layers.findIndex((layer) => layer.name === 'casing');

	if (start === -1) {
		return layers;
	}

	const others = layers.filter((layer) => layer.name !== 'casing');

	return [
		...others.slice(0, start),
		...layers.filter((layer) => layer.name === 'casing'),
		...others.slice(start),
	];
}
