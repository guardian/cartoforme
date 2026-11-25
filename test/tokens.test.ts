import { expect, test } from 'vitest';
import { color, font } from '../src/tokens';

test('color applies the opacity given after the palette key', () => {
	expect(color('bridge.casing')).toBe('rgba(140, 140, 140, 0.625)');
});

test('font shorthands fill in the default weight and size', () => {
	expect(font('sans')).toEqual(font('sans.regular.md'));
	// @ts-expect-error unknown weight
	expect(() => font('sans.heavy')).toThrow('Unknown font');
});

