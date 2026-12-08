import {
	type Color,
	type Rgb,
	clampRgb,
	formatHex,
	formatHex8,
	formatRgb,
	modeHsl,
	modeOklab,
	modeOklch,
	modeRgb,
	parse as parseCss,
	toGamut,
	useMode,
} from 'culori/fn';

const toRgb = useMode(modeRgb);
const toOklch = useMode(modeOklch);
// So that `parse` reads `hsl()` colours, and OKLCH converts to RGB.
useMode(modeHsl);
useMode(modeOklab);

const fitRgb = toGamut('rgb', 'oklch');

export function parse(color: string, name: string): Color {
	const parsed = parseCss(color);

	if (parsed === undefined) {
		throw new Error(
			`The colour "${name}" is "${color}", which is not a colour.`,
		);
	}

	return parsed;
}

function hexOf(color: Color): string {
	const rgb = clampRgb(toRgb(color));
	return rgb.alpha !== undefined && rgb.alpha < 1
		? formatHex8(rgb)
		: formatHex(rgb);
}

/**
 * Changes in OKLCH. The lightness is from 0 to 1, the chroma is from 0 to about 0.37, and the hue
 * is in degrees.
 */
export interface OklchChange {
	readonly lightness?: number;
	readonly chroma?: number;
	readonly hue?: number;
}

/**
 * Adds each change to the colour in OKLCH. A colour that the screen cannot show loses chroma until it can.
 */
export function adjust(
	color: string,
	change: OklchChange,
	name: string,
): string {
	const lch = toOklch(parse(color, name));

	return hexOf(
		fitRgb({
			...lch,
			l: lch.l + (change.lightness ?? 0),
			c: Math.max(0, lch.c + (change.chroma ?? 0)),
			// A gray has no hue.
			h: (lch.h ?? 0) + (change.hue ?? 0),
		}),
	);
}

/**
 * Moves the colour toward `target` by `t` of the distance between them. A negative `t` moves it away.
 */
export function mixToward(
	color: string,
	target: string,
	t: number,
	name: string,
): string {
	const from = toRgb(parse(color, name));
	const to = toRgb(parse(target, 'background'));
	const at = (key: 'r' | 'g' | 'b') => from[key] + (to[key] - from[key]) * t;
	const mixed: Rgb = { ...from, r: at('r'), g: at('g'), b: at('b') };

	return hexOf(mixed);
}

export function withOpacity(
	color: string,
	opacity: number,
	name: string,
): string {
	const rgb = clampRgb(toRgb(parse(color, name)));
	return formatRgb({ ...rgb, alpha: (rgb.alpha ?? 1) * opacity });
}
