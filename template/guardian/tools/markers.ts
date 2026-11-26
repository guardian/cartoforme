import {
	mapOutputs,
	type LayerGL,
	type LayerPart,
	type Value,
} from '../../../src/core';
import { tool } from '../theme';

export const markers = tool({
	/** The name of an icon in the sprite, or `null` for no icon. Without an icon, the text is centred. */
	icon:
		(icon: Value<string | null>) =>
		({ gl }) =>
			marker(icon, sizeOf(gl)),
	/** Removes the icon. The text moves to the centre. */
	hide:
		() =>
		({ gl }) =>
			marker(null, sizeOf(gl)),
	/** The size of the icon, as a multiple of its size in the sprite. The text moves to match. */
	size:
		(size: number) =>
		({ gl }) =>
			marker(iconOf(gl), size),
});

// The icon is on the left of the text.
function marker(icon: Value<string | null>, size: number): LayerPart<'symbol'> {
	const has = (output: unknown) => output !== null;
	return {
		layout: {
			'icon-image': mapOutputs(icon, (i) => i ?? ''),
			'icon-size': size,
			'text-anchor': mapOutputs(icon, (i) => (has(i) ? 'left' : 'center')),
			'text-offset': mapOutputs(icon, (i): [number, number] =>
				has(i) ? [size, size * 0.4] : [0, 0],
			),
		},
	};
}

function sizeOf(gl: LayerGL): number {
	const size = gl.layout['icon-size'] ?? 0.5;
	if (typeof size !== 'number') {
		throw new Error('The marker methods need an `icon-size` that is a number.');
	}
	return size;
}

// In GL, no icon is an empty string.
const iconOf = (gl: LayerGL): Value<string | null> =>
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	mapOutputs((gl.layout['icon-image'] ?? '') as Value<string>, (i) =>
		i === '' ? null : i,
	);
