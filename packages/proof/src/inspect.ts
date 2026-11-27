import {
	expression,
	function as styleFunction,
	v8,
	type Feature,
	type GlobalProperties,
	type StylePropertySpecification,
} from '@maplibre/maplibre-gl-style-spec';
import type { Map, MapGeoJSONFeature } from 'maplibre-gl';
import { layerLabel } from './debug';

export type InspectMode = 'data' | 'style' | 'off';

export const inspectModes: readonly InspectMode[] = ['data', 'style', 'off'];

// A point often hits the same feature in many layers. More than this is too long to read.
const maxFeatures = 8;

const escape = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const prop = (key: string, value: string) =>
	`<div class="prop"><span class="key">${escape(key)}</span> ${escape(value)}</div>`;

const text = (value: unknown): string =>
	typeof value === 'string' ? value : '';

// The path and the name that cartoforme writes in the metadata of a layer.
function marksOf(map: Map, id: string): string {
	const metadata: unknown = map.getLayer(id)?.metadata;

	if (typeof metadata !== 'object' || metadata === null) {
		return '';
	}

	const path = text(Reflect.get(metadata, 'cartoform:path'));
	const name = text(Reflect.get(metadata, 'cartoform:name'));

	return [path, name].filter((mark) => mark !== '').join(' · ');
}

function header(map: Map, feature: MapGeoJSONFeature, detail: string): string {
	const marks = marksOf(map, feature.layer.id);

	return (
		`<div class="layer">${escape(layerLabel(feature.layer.id))}</div>` +
		(marks === '' ? '' : `<div class="marks">${escape(marks)}</div>`) +
		`<div class="source">${escape(detail)}</div>`
	);
}

function data(map: Map, feature: MapGeoJSONFeature): string {
	const source =
		feature.sourceLayer === undefined
			? feature.source
			: `${feature.source} · ${feature.sourceLayer}`;
	const props = Object.entries(feature.properties).map(([key, value]) =>
		prop(key, String(value)),
	);

	return header(map, feature, source) + props.join('');
}

// The data expressions read the geometry type as a number, but a queried feature has a string.
const geometryIds: Readonly<Record<string, Feature['type']>> = {
	Point: 1,
	MultiPoint: 1,
	LineString: 2,
	MultiLineString: 2,
	Polygon: 3,
	MultiPolygon: 3,
};

function specOf(
	group: string,
	property: string,
): StylePropertySpecification | undefined {
	const properties: unknown = Reflect.get(v8, group);

	if (typeof properties !== 'object' || properties === null) {
		return undefined;
	}

	// The reference of the style spec has the specification of each property.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return Reflect.get(properties, property) as
		| StylePropertySpecification
		| undefined;
}

const isLegacyFunction = (value: unknown): boolean =>
	typeof value === 'object' &&
	value !== null &&
	!Array.isArray(value) &&
	Array.isArray(Reflect.get(value, 'stops'));

interface Evaluator {
	evaluate(globals: GlobalProperties, feature: Feature): unknown;
}

function evaluatorOf(
	value: unknown,
	property: string,
	spec: StylePropertySpecification,
): Evaluator | undefined {
	if (isLegacyFunction(value)) {
		return styleFunction.createFunction(value, spec);
	}

	const compiled = expression.createPropertyExpression(value, property, spec);

	return compiled.result === 'error' ? undefined : compiled.value;
}

function resolve(
	group: string,
	property: string,
	value: unknown,
	feature: MapGeoJSONFeature,
	zoom: number,
): unknown {
	const spec = specOf(group, property);

	if (spec === undefined) {
		return undefined;
	}

	const evaluator = evaluatorOf(value, property, spec);
	const type = geometryIds[feature.geometry.type] ?? 'Unknown';

	try {
		return evaluator?.evaluate(
			{ zoom },
			{ type, properties: feature.properties },
		);
	} catch {
		return undefined;
	}
}

// `toString` of a colour gives `rgba()`, and its channels are premultiplied. So the hex comes from the string.
function hexOf(rgba: string): string | undefined {
	const match =
		/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/.exec(
			rgba,
		);

	if (match === null) {
		return undefined;
	}

	const hex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
	const [, r, g, b, a] = match.map(Number);
	const color = `#${hex(r ?? 0)}${hex(g ?? 0)}${hex(b ?? 0)}`;

	if (a === undefined || Number.isNaN(a) || a >= 1) {
		return color;
	}

	return `${color}${hex(a * 255)}`;
}

function format(value: unknown): string {
	if (value === null || value === undefined) {
		return '—';
	}

	if (typeof value === 'object') {
		const string = String(value);
		return hexOf(string) ?? string;
	}

	return String(value);
}

function style(map: Map, feature: MapGeoJSONFeature, zoom: number): string {
	const layer = map.getLayer(feature.layer.id)?.serialize();

	if (layer === undefined) {
		return '';
	}

	const minzoom = layer.minzoom ?? 0;
	const maxzoom = layer.maxzoom ?? 24;
	const rows = [prop('zoom range', `${minzoom}–${maxzoom}`)];
	const groups: [string, object | undefined][] = [
		[`layout_${layer.type}`, layer.layout],
		[`paint_${layer.type}`, 'paint' in layer ? layer.paint : undefined],
	];

	for (const [group, values] of groups) {
		for (const [property, value] of Object.entries(values ?? {})) {
			const resolved = resolve(group, property, value, feature, zoom);

			if (resolved !== undefined) {
				rows.push(prop(property, format(resolved)));
			}
		}
	}

	return header(map, feature, layer.type) + rows.join('');
}

/**
 * The HTML of the tooltip: the data or the resolved style of each feature at the point.
 */
export function tooltipOf(
	map: Map,
	features: readonly MapGeoJSONFeature[],
	mode: Exclude<InspectMode, 'off'>,
): string {
	if (features.length === 0) {
		return '<div class="empty">no features</div>';
	}

	const zoom = map.getZoom();

	return features
		.slice(0, maxFeatures)
		.map((feature) => {
			const body =
				mode === 'style' ? style(map, feature, zoom) : data(map, feature);
			return `<div class="feature">${body}</div>`;
		})
		.join('');
}
