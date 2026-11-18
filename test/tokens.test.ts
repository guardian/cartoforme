import { expect, test } from 'vitest';
import { layer } from '../src/core';
import { color, font, getTheme, halo, withTheme } from '../src/tokens';

test('layer combines tokens with the layer’s own GL, which wins', () => {
	const result = layer(font('sans.bold'), halo(), {
		id: 'labels',
		type: 'symbol',
		source: 'protomaps',
		layout: { 'text-field': ['get', 'name'], 'text-size': 13 },
		paint: { 'text-color': color('place.label') },
	});

	expect(result).toEqual({
		id: 'labels',
		type: 'symbol',
		source: 'protomaps',
		layout: {
			...font('sans.bold').layout,
			'text-field': ['get', 'name'],
			'text-size': 13,
		},
		paint: { ...halo().paint, 'text-color': color('place.label') },
	});
});

test('color applies the opacity given after the palette key', () => {
	expect(color('bridge.casing')).toBe('rgba(140, 140, 140, 0.625)');
});

test('font shorthands fill in the default weight and size', () => {
	expect(font('sans')).toEqual(font('sans.regular.md'));
	// @ts-expect-error unknown weight
	expect(() => font('sans.heavy')).toThrow('Unknown font');
});

test('withTheme restores the ambient theme, even when it throws', () => {
	const before = getTheme();

	expect(() =>
		withTheme({ mode: 'light' }, () => {
			throw new Error('boom');
		}),
	).toThrow('boom');
	expect(getTheme()).toBe(before);
});
