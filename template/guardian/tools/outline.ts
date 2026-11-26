import { type Value } from '../../../src/core';
import { tool } from '../theme';

// The methods know the outline by its layer name: `outline`.
export const outline = tool({
	/** Hides the line around the area. The layer stays in the style. */
	hide:
		() =>
		({ name }) =>
			name === 'outline' ? { layout: { visibility: 'none' } } : undefined,
	/** The width of the line around the area, in px. */
	width:
		(width: Value<number>) =>
		({ name }) =>
			name === 'outline' ? { paint: { 'line-width': width } } : undefined,
});
