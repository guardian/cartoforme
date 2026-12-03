import { source, type Filter } from '#core';

type Values = [string, ...string[]];

const point = () => (f: Filter) => f.geometry('Point');
const line = () => (f: Filter) => f.geometry('LineString');
const polygon = () => (f: Filter) => f.geometry('Polygon');
const cls =
	(...values: Values) =>
	(f: Filter) =>
		f.is('class', ...values);
const brunnel = (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) =>
	f.is('brunnel', value);
const rankLte = (rank: number) => (f: Filter) =>
	f.and(['all', ['<=', ['get', 'rank'], rank], ['has', 'rank']]);
const rankGte = (rank: number) => (f: Filter) =>
	f.and(['all', ['>=', ['get', 'rank'], rank], ['has', 'rank']]);

// The `layer` property gives the level of a building. Buildings below the ground have a negative level.
// Most buildings have no `layer`, so `to-number` gives them level 0. Without it, the filter errors on them.
const aboveGround = () => (f: Filter) =>
	f.and(['>=', ['to-number', ['get', 'layer'], 0], 0]);

/**
 * The layers of the OpenMapTiles tileset of Datawrapper, with the filter methods of each.
 * `class` is the OpenMapTiles property `class`.
 */
export const openmaptiles = source(
	'openmaptiles',
	{
		type: 'vector',
		tiles: [
			'https://tiles-stg.dwcdn.net/no-cache/openmaptiles/v8/{z}/{x}/{y}.pbf',
		],
		minzoom: 0,
		maxzoom: 14,
		attribution: '© OpenMapTiles © OpenStreetMap contributors',
	},
	{
		aeroway: { line, polygon, class: cls },
		boundary: { line },
		building: { polygon, aboveGround },
		landcover: { polygon, class: cls },
		landuse: { polygon, class: cls },
		park: { polygon, class: cls },
		place: { point, class: cls, rankLte, rankGte },
		transportation: { line, class: cls, brunnel },
		transportation_name: { line, class: cls },
		water: { polygon, class: cls },
		water_name: { point, line, class: cls },
		waterway: { line, class: cls, brunnel },
	},
);

/**
 * The relief of the mountains of Datawrapper, in six levels of `shadow`.
 */
export const terrain = source(
	'terrain',
	{
		type: 'vector',
		tiles: ['https://tiles-stg.dwcdn.net/no-cache/terrain/v8/{z}/{x}/{y}.pbf'],
		minzoom: 3,
		maxzoom: 10,
	},
	{ relief: { polygon } },
);
