import {
	validateStyleMin,
	type LayerSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { describe, expect, test } from 'vitest';
import type { Theme } from '../src/core';
import * as designs from '../template/guardian/designs';
import { light } from '../template/guardian/theme';

const validate = (layers: LayerSpecification[]) =>
	validateStyleMin({
		version: 8,
		glyphs: 'https://example.com/{fontstack}/{range}.pbf',
		sprite: 'https://example.com/sprite',
		sources: {
			protomaps: { type: 'vector', url: 'https://example.com/tiles.json' },
		},
		layers,
	});

type ToolSet = Record<string, Record<string, (...args: unknown[]) => void>>;
interface Loose {
	style(fn: (args: { tools: ToolSet }) => void): Loose;
	id(id: string): Loose;
	source(name: string, sourceLayer: string): Loose;
	render(theme: Theme): LayerSpecification[];
}

// The tests call every design in the same way, so they ignore the type of each design.
const entries = Object.entries(designs).filter(
	([, value]) => 'source' in value,
);
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
const marks = entries.map(
	([name, design]) =>
		[
			name,
			(design as unknown as Loose).id('test').source('protomaps', 'test'),
		] as const,
);

describe('designs', () => {
	test.each(marks)('%s renders valid GL', (_, mark) => {
		expect(validate(mark.render(light))).toEqual([]);
	});

	test('the background is a layer without a source', () => {
		expect(designs.background.render(light)).toEqual([
			{
				id: 'background',
				type: 'background',
				paint: { 'background-color': light.color('land.fill') },
			},
		]);
	});

	test('a road casing is wider than its fill, and a tunnel casing is on each side of its fill', () => {
		const [casing, fill] = designs.roadPrimary
			.id('r')
			.source('protomaps', 'roads')
			.render(light);
		expect(casing).toMatchObject({ id: 'r-casing', minzoom: 12 });
		expect(fill).toMatchObject({ id: 'r-fill', minzoom: 8 });

		const [, tunnelCasing] = designs.tunnelMotorway
			.id('t')
			.source('protomaps', 'roads')
			.render(light);
		expect(
			tunnelCasing?.type === 'line' && tunnelCasing.paint?.['line-gap-width'],
		).toBeTruthy();
	});

	test('a service road is the casing of a minor road', () => {
		const layers = designs.roadService
			.id('s')
			.source('protomaps', 'roads')
			.render(light);
		expect(layers.map((l) => l.id)).toEqual(['s-casing']);
	});
});

// Each method must change the GL of at least one design. Add an example for each new method.
const examples: Record<string, unknown[]> = {
	'visibility.opacity': [0.3],
	'visibility.dim': [0.5],
	'label.text': [['get', 'ref']],
	'label.typeface': ['egyptian.bold'],
	'label.size': ['xl'],
	'label.color': ['#ff0000'],
	'label.halo': ['thin'],
	'label.hideHalo': [],
	'markers.hide': [],
	'markers.icon': ['square-8'],
	'markers.size': [0.8],
	'roads.width': [2, 3],
	'tunnels.width': [2],
	'lines.joins': ['miter'],
	'lines.color': ['#ff0000'],
	'fills.color': ['#ff0000'],
	'outline.hide': [],
	'outline.width': [5],
};

const methodsOf = (mark: Loose): string[] => {
	let names: string[] = [];
	mark
		.style(({ tools }) => {
			names = Object.entries(tools).flatMap(([group, methods]) =>
				Object.keys(methods).map((name) => `${group}.${name}`),
			);
		})
		.render(light);
	return names;
};
const methods = [...new Set(marks.flatMap(([, mark]) => methodsOf(mark)))];

test.each(methods)('%s changes the GL', (method) => {
	const args = examples[method];
	expect(args, `add an example for "${method}"`).toBeDefined();
	const [group = '', name = ''] = method.split('.');

	const changed = marks
		.map(([, mark]) => mark)
		.filter((mark) => methodsOf(mark).includes(method))
		.filter((mark) => {
			const layers = mark
				.style(({ tools }) => tools[group]?.[name]?.(...(args ?? [])))
				.render(light);
			expect(validate(layers)).toEqual([]);
			return JSON.stringify(layers) !== JSON.stringify(mark.render(light));
		});
	expect(changed.length).toBeGreaterThan(0);
});
