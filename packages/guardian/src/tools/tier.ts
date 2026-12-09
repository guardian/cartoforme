import {
	type FaceKey,
	type LayerView,
	type Modify,
	type SizeKey,
	type Value,
	tool,
	zoom,
} from '#core';
import { label } from './label';

// From the weakest to the strongest.
const tiers = {
	quiet: ['sans', 'sm'],
	normal: ['sans.bold', 'sm'],
	strong: ['sans.bold', 'md'],
	major: ['headline.bold', 'lg'],
	display: ['headline.bold', 'xl'],
} as const satisfies Record<string, readonly [FaceKey, SizeKey]>;

export type Tier = keyof typeof tiers;

const names = Object.keys(tiers) as Tier[];

type Stop<T> = [zoom: number, value: T];

export const tier = tool({
	/**
	 * The typeface and the size of the label: a tier, such as `'strong'`, or a `zoom()` ramp of tiers.
	 */
	set: (value: Value<Tier>) => () => apply(stepsOf(value).map(toTier)),

	/**
	 * One tier stronger at each zoom. The strongest tier stays.
	 */
	promote: (): Modify => (layer) => apply(shift(tiersOf(layer), 1)),

	/**
	 * One tier weaker at each zoom. The weakest tier stays.
	 */
	demote: (): Modify => (layer) => apply(shift(tiersOf(layer), -1)),
});

function apply(stops: Stop<Tier>[]): Modify[] {
	const faces = changes(stops.map(([z, t]) => [z, tiers[t][0]]));
	const sizes = changes(stops.map(([z, t]) => [z, tiers[t][1]]));
	return [label.typeface(zoom(faces)), label.size(zoom(sizes))];
}

function shift(stops: Stop<Tier>[], by: number): Stop<Tier>[] {
	const last = names.length - 1;
	return stops.map(([z, t]) => {
		const i = Math.min(last, Math.max(0, names.indexOf(t) + by));
		return [z, names[i] ?? t];
	});
}

function toTier([z, value]: Stop<unknown>): Stop<Tier> {
	if (typeof value !== 'string' || !names.includes(value as Tier)) {
		throw new Error(
			`${JSON.stringify(value)} is not a tier. The tiers are: ${names.join(', ')}.`,
		);
	}
	return [z, value as Tier];
}

// The tier at each zoom where the typeface or the size of the layer changes.
function tiersOf({ gl, theme }: LayerView): Stop<Tier>[] {
	const fonts = stepsOf(gl.layout['text-font']);
	const sizes = stepsOf(gl.layout['text-size']);
	const zooms = [...new Set([...fonts, ...sizes].map(([z]) => z))];

	return zooms
		.sort((a, b) => a - b)
		.map((z) => {
			const [font] = (at(fonts, z) as string[] | undefined) ?? [];
			const size = at(sizes, z);
			const found = names.find((name) => {
				const [face, px] = tiers[name];
				return theme.face(face).font === font && theme.size(px) === size;
			});
			if (found === undefined) {
				throw new Error(
					`At zoom ${z}, the label is ${font} at ${String(size)}px, which is not a tier.`,
				);
			}
			return [z, found];
		});
}

const at = (stops: Stop<unknown>[], z: number): unknown =>
	stops.findLast(([stop]) => stop <= z)?.[1];

// Keeps a stop only where the value changes, so the GL has no stop that does nothing.
function changes<T>(stops: Stop<T>[]): Record<number, T> {
	const result: Record<number, T> = {};
	let last: T | undefined;

	for (const [z, value] of stops) {
		if (value !== last) {
			result[z] = value;
			last = value;
		}
	}

	return result;
}

// A constant is one stop at zoom 0. The outputs of a `step` on zoom are its other stops.
function stepsOf(value: unknown): Stop<unknown>[] {
	if (!Array.isArray(value) || value[0] !== 'step') {
		return [[0, unwrap(value)]];
	}

	const [, input, base, ...pairs] = value as unknown[];

	if (!Array.isArray(input) || input[0] !== 'zoom') {
		throw new Error('A tier can only change with a `zoom()` step.');
	}

	const stops: Stop<unknown>[] = [[0, unwrap(base)]];

	for (let i = 0; i < pairs.length; i += 2) {
		stops.push([Number(pairs[i]), unwrap(pairs[i + 1])]);
	}

	return stops;
}

const unwrap = (output: unknown) =>
	Array.isArray(output) && output[0] === 'literal' ? output[1] : output;
