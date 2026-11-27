import type { Map } from 'maplibre-gl';

// A small fixed size is fast, and the two canvases can differ in size by a fraction of a pixel.
const width = 320;
const height = 240;

const scratch = document.createElement('canvas');
scratch.width = width;
scratch.height = height;

const context = (canvas: HTMLCanvasElement, read: boolean) => {
	const result = canvas.getContext('2d', { willReadFrequently: read });

	if (result === null) {
		throw new Error('The browser has no 2D canvas.');
	}

	return result;
};

const scratchContext = context(scratch, true);

// The GL drawing buffer can be read only in the same task as a paint. So the map paints first.
function sample(map: Map): Uint8ClampedArray {
	map.redraw();
	scratchContext.clearRect(0, 0, width, height);
	scratchContext.drawImage(map.getCanvas(), 0, 0, width, height);
	return scratchContext.getImageData(0, 0, width, height).data;
}

/**
 * Compares two maps pixel by pixel and draws the differences in red on `canvas`. It returns the
 * fraction of pixels that are the same.
 */
export function compare(a: Map, b: Map, canvas: HTMLCanvasElement): number {
	canvas.width = width;
	canvas.height = height;

	const target = context(canvas, false);
	const left = sample(a);
	const right = sample(b);
	const out = target.createImageData(width, height);
	const pixels = width * height;
	let different = 0;

	for (let i = 0; i < pixels * 4; i += 4) {
		const same =
			left[i] === right[i] &&
			left[i + 1] === right[i + 1] &&
			left[i + 2] === right[i + 2];

		if (same) {
			const grey =
				((left[i] ?? 0) + (left[i + 1] ?? 0) + (left[i + 2] ?? 0)) / 3;
			out.data.set([grey, grey, grey, 60], i);
		} else {
			different += 1;
			out.data.set([255, 0, 0, 255], i);
		}
	}

	target.putImageData(out, 0, 0);

	return 1 - different / pixels;
}
