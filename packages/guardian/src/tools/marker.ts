import {
	type LayerGL,
	type LayerPart,
	type Value,
	mapOutputs,
	tool,
} from '#core';

/**
 * The side of the marker that the text is on.
 */
export type Side = 'right' | 'left' | 'top' | 'bottom';

const anchors = {
	right: 'left',
	left: 'right',
	top: 'bottom',
	bottom: 'top',
} as const satisfies Record<Side, string>;

const sides = Object.keys(anchors) as Side[];

// The text offset in ems, for an icon of each size.
const offsets: Record<Side, (size: number) => [number, number]> = {
	right: (size) => [size, size * 0.4],
	left: (size) => [-size, size * 0.4],
	top: (size) => [0, -size],
	bottom: (size) => [0, size],
};

export const marker = tool({
	/**
	 * A circle beside the text. `side` is the side of the circle that the text is on: by default,
	 * the side that it is on now, or `right`.
	 */
	circle:
		(side?: Side) =>
		({ gl }) =>
			place(shape('circle', gl), sizeOf(gl), side ?? sideOf(gl)),

	/**
	 * A square beside the text. `side` is the side of the square that the text is on: by default,
	 * the side that it is on now, or `right`.
	 */
	square:
		(side?: Side) =>
		({ gl }) =>
			place(shape('square', gl), sizeOf(gl), side ?? sideOf(gl)),

	/**
	 * The name of an icon in the sprite, or `'none'` for no icon. A GL expression gives a name at
	 * each output.
	 */
	icon:
		(icon: Value<string>, side?: Side) =>
		({ gl }) =>
			place(icon, sizeOf(gl), side ?? sideOf(gl)),

	/**
	 * Removes the marker. The text moves to the centre.
	 */
	none:
		() =>
		({ gl }) =>
			place('none', sizeOf(gl), 'right'),

	/**
	 * The side of the marker that the text is on.
	 */
	side:
		(side: Side) =>
		({ gl }) =>
			place(iconOf(gl), sizeOf(gl), side),

	/**
	 * The size of the icon, as a multiple of its size in the sprite. The text moves to match.
	 */
	size:
		(size: number) =>
		({ gl }) =>
			place(iconOf(gl), size, sideOf(gl)),
});

function place(
	icon: Value<string>,
	size: number,
	side: Side,
): LayerPart<'symbol'> {
	const shown = (output: unknown) => output !== 'none';
	return {
		layout: {
			'icon-image': mapOutputs(icon, (i) => (i === 'none' ? '' : i)),
			'icon-size': size,
			'text-anchor': mapOutputs(icon, (i) =>
				shown(i) ? anchors[side] : 'center',
			),
			'text-offset': mapOutputs(icon, (i): [number, number] =>
				shown(i) ? offsets[side](size) : [0, 0],
			),
		},
	};
}

// A subject label has the dark `-subject` version of its icon, so a new shape keeps it.
function shape(name: 'circle' | 'square', gl: LayerGL): string {
	let subject = false;
	mapOutputs(iconOf(gl), (i) => {
		subject ||= typeof i === 'string' && i.endsWith('-subject');
		return i;
	});
	return `guardian:${name}-12${subject ? '-subject' : ''}`;
}

function sizeOf(gl: LayerGL): number {
	const size = gl.layout['icon-size'] ?? 0.5;

	if (typeof size !== 'number') {
		throw new Error('The marker methods need an `icon-size` that is a number.');
	}

	return size;
}

function sideOf(gl: LayerGL): Side {
	let side: Side = 'right';
	mapOutputs(gl.layout['text-anchor'] ?? 'center', (anchor) => {
		side = sides.find((s) => anchors[s] === anchor) ?? side;
		return anchor;
	});
	return side;
}

// In GL, no icon is an empty string.
const iconOf = (gl: LayerGL): Value<string> =>
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	mapOutputs((gl.layout['icon-image'] ?? '') as Value<string>, (i) =>
		i === '' ? 'none' : i,
	);
