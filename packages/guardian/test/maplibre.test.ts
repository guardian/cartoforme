import {
	validateStyleMin,
	type LayerSpecification,
	type SourceSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { describe, expect, test } from 'vitest';
import { group, layer, maplibre, source, type MapLike } from '#core';
import { waterBody } from '#guardian/designs';
import { basemap, protomaps } from '#guardian/interactives';
import { light } from '#guardian/theme';

const glyphs = light.resources.glyphs;
const guardian = { id: 'guardian', url: light.resources.sprites?.guardian };
const hostGlyphs = 'https://host.example.com/{fontstack}/{range}.pbf';
const ids = (layers: readonly LayerSpecification[]) => layers.map((l) => l.id);

class FakeMap implements MapLike {
	layers: LayerSpecification[] = [
		{ id: 'host-background', type: 'background' },
		{ id: 'host-labels', type: 'symbol', source: 'host' },
	];
	sources = new Map<string, SourceSpecification>([
		['host', { type: 'geojson', data: '/host.json' }],
	]);
	sprites = [{ id: 'default', url: 'https://host.example.com/sprite' }];

	constructor(public glyphs: string | null = null) {}

	getStyle() {
		return { layers: this.layers };
	}
	getLayer(id: string) {
		return this.layers.find((l) => l.id === id);
	}
	addLayer(gl: LayerSpecification, before?: string) {
		const index = this.layers.findIndex((l) => l.id === before);
		this.layers.splice(index === -1 ? this.layers.length : index, 0, gl);
	}
	removeLayer(id: string) {
		this.layers = this.layers.filter((l) => l.id !== id);
	}
	getSource(id: string) {
		return this.sources.get(id);
	}
	addSource(id: string, definition: SourceSpecification) {
		this.sources.set(id, definition);
	}
	removeSource(id: string) {
		this.sources.delete(id);
	}
	getGlyphs() {
		return this.glyphs;
	}
	setGlyphs(url: string | null) {
		this.glyphs = url;
	}
	getSprite() {
		return this.sprites;
	}
	addSprite(id: string, url: string) {
		this.sprites = [...this.sprites, { id, url }];
	}
	removeSprite(id: string) {
		this.sprites = this.sprites.filter((s) => s.id !== id);
	}
}

describe('style', () => {
	test('makes a complete document with only the resources that the layers use', () => {
		const style = maplibre.style(basemap, light, {
			center: [-1, 51.4],
			zoom: 9,
		});

		expect(validateStyleMin(style)).toEqual([]);
		expect(style).toMatchObject({
			version: 8,
			center: [-1, 51.4],
			zoom: 9,
			glyphs,
			sprite: [guardian],
			sources: { protomaps: protomaps.earth.definition },
		});
		expect(maplibre.layers({ getStyle: () => style }, 'roads.tunnels')).toEqual(
			ids(basemap.pick('roads.tunnels').render(light)),
		);

		const url = 'pmtiles://http://localhost:8080/tiles.pmtiles';
		const water = maplibre.style(basemap.pick('water'), light, {
			sources: { protomaps: { url } },
		});

		expect(water.glyphs).toBeUndefined();
		expect(water.sprite).toBeUndefined();
		expect(water.sources).toEqual({
			protomaps: { ...protomaps.water.definition, url },
		});
	});

	test('draws the data of the consumer, and needs a definition for each source', () => {
		const flood = source('flood', { type: 'geojson', data: '/flood.json' });
		const results = layer({
			id: 'results',
			type: 'fill',
			source: 'results',
			paint: { 'fill-color': ['get', 'colour'] },
		});
		const data: SourceSpecification = {
			type: 'geojson',
			data: '/results.json',
		};

		const style = maplibre.style(
			group({ flood: waterBody.id('flood').source(flood), results }),
			light,
			{ sources: { results: data } },
		);

		expect(validateStyleMin(style)).toEqual([]);
		expect(style.sources).toEqual({ flood: flood.definition, results: data });
		expect(() => maplibre.style(results, light)).toThrow(
			'The source "results" has no definition.',
		);
		expect(() =>
			maplibre.style(results, light, { sources: { result: data } }),
		).toThrow('No layer uses the source "result"');
	});

	test('takes the resources from the theme of each group', () => {
		const local = 'http://localhost:8080/fonts/{fontstack}/{range}.pbf';
		const labels = basemap
			.pick('labels')
			.theme({ resources: { glyphs: local } });

		expect(maplibre.style(labels, light).glyphs).toBe(local);
		expect(() =>
			maplibre.style(
				basemap.edit('labels.water', (water) =>
					water.theme({ resources: { glyphs: local } }),
				),
				light,
			),
		).toThrow('A map has one glyphs URL.');
	});
});

describe('mount', () => {
	test('adds plates to a map, and remove takes them off again', () => {
		const map = new FakeMap();
		const view = maplibre.mount(
			map,
			basemap.pick('roads.surface', 'labels.places'),
			light,
			{ before: 'host-labels' },
		);

		expect(map.layers.at(-1)?.id).toBe('host-labels');
		expect(map.sources.get('protomaps')).toEqual(protomaps.roads.definition);
		expect(map.glyphs).toBe(glyphs);
		expect(map.sprites.map((s) => s.id)).toEqual(['default', 'guardian']);
		expect(view.layers('roads.surface', 'casing')).toEqual([
			'road-service-casing',
			'road-minor-casing',
			'road-secondary-tertiary-casing',
			'road-primary-casing',
			'road-trunk-casing',
			'road-motorway-ramp-casing',
			'road-motorway-casing',
		]);
		expect(maplibre.layers(map, 'labels.places')).toEqual(
			view.layers('labels.places'),
		);

		view.remove();
		expect(map).toEqual(new FakeMap(glyphs));
	});

	test('changes nothing when it clashes with the map', () => {
		const map = new FakeMap(hostGlyphs);

		expect(() => maplibre.mount(map, basemap.pick('labels'), light)).toThrow(
			'A map has one glyphs URL.',
		);
		expect(map).toEqual(new FakeMap(hostGlyphs));

		expect(() =>
			maplibre.mount(map, basemap.pick('water'), light, { before: 'nope' }),
		).toThrow('The map has no layer "nope"');
		expect(() =>
			maplibre.mount(
				map,
				layer({ id: 'x', type: 'fill', source: 'host' }),
				light,
				{
					sources: { host: { data: '/other.json' } },
				},
			),
		).toThrow('The map already has the source "host"');
		expect(map).toEqual(new FakeMap(hostGlyphs));

		map.setGlyphs(glyphs ?? null);
		const view = maplibre.mount(map, basemap.pick('labels'), light);
		expect(() => maplibre.mount(map, basemap.pick('labels'), light)).toThrow(
			'The map already has a layer "label-water-line-major".',
		);

		view.remove();
		expect(map).toEqual(new FakeMap(glyphs));
	});
});
