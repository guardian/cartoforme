import type { LayerSpecification } from '@maplibre/maplibre-gl-style-spec';

export type LayerPart<
	T extends LayerSpecification['type'] = LayerSpecification['type'],
> = Partial<Extract<LayerSpecification, { type: T }>>;

/**
 * Combines parts into one layer, in order. `layout` and `paint` are merged property by property.
 * Every other key is replaced by later parts.
 */
export function layer(...parts: LayerPart[]): LayerSpecification {
	const merged: Record<string, unknown> = {};
	let layout: Record<string, unknown> | undefined;
	let paint: Record<string, unknown> | undefined;

	for (const part of parts) {
		const { layout: partLayout, paint: partPaint, ...rest } = part;
		Object.assign(merged, rest);
		if (partLayout) {
			layout = { ...layout, ...partLayout };
		}
		if (partPaint) {
			paint = { ...paint, ...partPaint };
		}
	}

	if (layout) {
		merged.layout = layout;
	}
	if (paint) {
		merged.paint = paint;
	}

	// The parts are partial layers, so only the caller knows they add up to a whole one.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return merged as LayerSpecification;
}
