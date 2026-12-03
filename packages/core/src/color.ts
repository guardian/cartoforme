import {
	type Color,
	type Rgb,
	clampRgb,
	formatHex,
	formatHex8,
	formatRgb,
	modeHsl,
	modeRgb,
	parse as parseCss,
	useMode,
} from 'culori/fn';

const toRgb = useMode(modeRgb);
const toHsl = useMode(modeHsl);

function parse(color: string, name: string): Color {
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
 * Changes the HSL lightness by `points` percentage points, and keeps the hue and the saturation.
 */
export function lighten(color: string, points: number, name: string): string {
	const hsl = toHsl(parse(color, name));
	const l = Math.min(1, Math.max(0, hsl.l + points / 100));

	return hexOf({ ...hsl, l });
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
