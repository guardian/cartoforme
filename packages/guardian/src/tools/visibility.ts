import {
	type LayerGL,
	type LayerType,
	type Value,
	mapOutputs,
	tool,
} from 'cartoforme-core';

export const visibility = tool({
	/**
	 * A number, a `zoom()` ramp, or any GL expression. When a ramp is 0 at one end, the layer also
	 * gets the `minzoom` or `maxzoom` where it starts to show, if it has none. When the theme option
	 * `fade` is `false`, a ramp becomes its highest value.
	 */
	opacity:
		(value: Value<number>) =>
		({ type, gl, theme }) => ({
			...zoomRange(value, gl),
			paint: each(type, () => (theme.options.fade ? value : peak(value))),
		}),

	/**
	 * Multiplies the opacity, whatever its form.
	 */
	dim:
		(factor: number) =>
		({ type, gl }) => ({
			paint: each(type, (key) => scale(gl.paint[key] ?? 1, factor)),
		}),
});

const each = (type: LayerType, fn: (key: string) => unknown) =>
	Object.fromEntries(opacityKeys[type].map((key) => [key, fn(key)]));

// The opacity paint properties of each layer type, from the reference of the style spec.
// The reference is large, so this list is used. A test makes sure that it stays the same as the reference.
// `fill-layer-opacity` and `line-layer-opacity` multiply the other opacities, so they are not used.
export const opacityKeys: Readonly<Record<LayerType, readonly string[]>> = {
	fill: ['fill-opacity'],
	line: ['line-opacity'],
	symbol: ['icon-opacity', 'text-opacity'],
	circle: ['circle-opacity', 'circle-stroke-opacity'],
	heatmap: ['heatmap-opacity'],
	'fill-extrusion': ['fill-extrusion-opacity'],
	raster: ['raster-opacity'],
	hillshade: [],
	'color-relief': ['color-relief-opacity'],
	background: ['background-opacity'],
};

const scale = (value: unknown, factor: number) =>
	mapOutputs<number, number>(value as Value<number>, (v) =>
		typeof v === 'number' ? v * factor : ['*', factor, v],
	);

function peak(value: Value<number>): Value<number> {
	const values = rampOf(value)?.stops.map(([, v]) => v) ?? [];
	const numbers = values.filter((v): v is number => typeof v === 'number');

	if (values.length === 0 || numbers.length !== values.length) {
		return value;
	}

	return Math.max(...numbers);
}

// Outside these zooms, the opacity of the ramp is 0.
function zoomRange(
	value: Value<number>,
	gl: LayerGL,
): { minzoom?: number; maxzoom?: number } {
	const ramp = rampOf(value);
	const stops = ramp?.stops ?? [];
	const zero = stops.map(([, v]) => v === 0);
	const first = zero.indexOf(false);

	if (stops.length < 2 || first === -1) {
		return {};
	}

	const last = zero.lastIndexOf(false);
	const leading = ramp?.step === true ? stops[first] : stops[first - 1];
	const trailing = stops[last + 1];

	return {
		...(first === 0 || leading === undefined || gl.minzoom !== undefined
			? {}
			: { minzoom: leading[0] }),
		...(trailing === undefined || gl.maxzoom !== undefined
			? {}
			: { maxzoom: trailing[0] }),
	};
}

interface Ramp {
	stops: [number, unknown][];
	step: boolean;
}

// Reads the stops of a `step` or `interpolate` on `['zoom']`. Returns `undefined` for other values.
function rampOf(value: Value<number>): Ramp | undefined {
	if (!Array.isArray(value)) {
		return undefined;
	}

	const [operator, ...rest] = value as unknown[];

	if (operator === 'step' && isZoom(rest[0])) {
		const [, base, ...pairs] = rest;
		return { stops: [[0, base], ...pairsOf(pairs)], step: true };
	}

	if (operator === 'interpolate' && isZoom(rest[1])) {
		return { stops: pairsOf(rest.slice(2)), step: false };
	}

	return undefined;
}

const isZoom = (input: unknown) => Array.isArray(input) && input[0] === 'zoom';

function pairsOf(flat: unknown[]): [number, unknown][] {
	const pairs: [number, unknown][] = [];

	for (let i = 0; i < flat.length; i += 2) {
		pairs.push([Number(flat[i]), flat[i + 1]]);
	}

	return pairs;
}
