import { mapOutputs, type Value } from '../../../src/core';
import { tool } from '../theme';

// The methods know the layers of a road by name: `casing` and `fill`.
export const roads = tool({
	/** The width of the road in px. The casing is wider by `extra` px, or by the default amount. */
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
