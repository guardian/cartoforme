import type { ExpressionFilterSpecification } from '@maplibre/maplibre-gl-style-spec';
import { source, type Filter } from '#core';

type Values = [string, ...string[]];

const point = () => (f: Filter) => f.geometry('Point');
const line = () => (f: Filter) => f.geometry('LineString');
const polygon = () => (f: Filter) => f.geometry('Polygon');
const kind =
	(...values: Values) =>
	(f: Filter) =>
		f.is('kind', ...values);
const kindDetail =
	(...values: Values) =>
	(f: Filter) =>
		f.is('kind_detail', ...values);
// `has` replaces the clauses that test `min_zoom`, so a new zoom replaces the old one.
const minZoomLte = (zoom: number) => (f: Filter) =>
	f.has('min_zoom').and(['<=', ['get', 'min_zoom'], zoom]);
const minZoomGte = (zoom: number) => (f: Filter) =>
	f.has('min_zoom').and(['>=', ['get', 'min_zoom'], zoom]);

// A feature matches its local name or its English name, so a label in either language finds it.
const named = (values: Values): ExpressionFilterSpecification => [
	'any',
	['in', ['get', 'name'], ['literal', values]],
	['in', ['get', 'name:en'], ['literal', values]],
];
const name =
	(...values: Values) =>
	(f: Filter) =>
		f.pick('kind').and(named(values));
const nameNot =
	(...values: Values) =>
	(f: Filter) =>
		f.and(['!', named(values)]);

/**
 * The layers of a Protomaps tileset, with the filter methods of each.
 */
export const protomaps = source(
	'protomaps',
	{
		type: 'vector',
		url: 'pmtiles://https://interactive.guim.co.uk/maptiles/pmtiles/2025/20251208.pmtiles',
		attribution: '© OpenStreetMap',
	},
	{
		boundaries: { line, kind },
		buildings: { polygon, kind },
		earth: { polygon },
		landcover: { polygon, kind },
		landuse: { polygon, kind },
		places: { point, kind, kindDetail, minZoomLte, minZoomGte, name, nameNot },
		roads: { line, kind, kindDetail, name, nameNot },
		water: { point, line, polygon, kind, name, nameNot },
	},
);
