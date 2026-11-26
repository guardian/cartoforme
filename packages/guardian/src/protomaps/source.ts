import { source, type Filter } from 'cartoforme-core';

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
const minZoomLte = (zoom: number) => (f: Filter) =>
	f.and(['all', ['<=', ['get', 'min_zoom'], zoom], ['has', 'min_zoom']]);
const minZoomGte = (zoom: number) => (f: Filter) =>
	f.and(['all', ['>=', ['get', 'min_zoom'], zoom], ['has', 'min_zoom']]);

/**
 * The layers of a Protomaps tileset, with the filter methods of each.
 */
export const protomaps = source(
	'protomaps',
	{
		type: 'vector',
		url: 'pmtiles://https://gdn-cdn.s3.amazonaws.com/maptiles/pmtiles/2025/20251208.pmtiles',
		attribution: '© OpenStreetMap',
	},
	{
		boundaries: { line, kind },
		buildings: { polygon, kind },
		earth: { polygon },
		landcover: { polygon, kind },
		landuse: { polygon, kind },
		places: { point, kind, kindDetail, minZoomLte, minZoomGte },
		roads: { line, kind, kindDetail },
		water: { point, line, polygon, kind },
	},
);
