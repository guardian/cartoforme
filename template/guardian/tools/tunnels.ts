import { mapOutputs, type Value } from '../../../src/core';
import { tool } from '../theme';

// The methods know the layers of a tunnel by name: `casing` and `fill`.
export const tunnels = tool({
	/** The width of the tunnel in px. The casing is a dashed line on each side of it. */
	width:
		(width: Value<number>) =>
		({ name }) => {
			if (name !== 'casing') {
				return { paint: { 'line-width': width } };
			}
			return { paint: { 'line-width': side(width), 'line-gap-width': width } };
		},
});

// The line on each side is 3w / (w + 10) px wide, and at least 0.35 px.
const side = (width: Value<number>) =>
	mapOutputs(width, (w) => {
		if (typeof w === 'number') {
			return Math.max(0.35, (3 * w) / (w + 10));
		}
		return ['max', 0.35, ['/', ['*', 3, w], ['+', w, 10]]];
	});
