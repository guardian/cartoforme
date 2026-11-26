import reference from '@maplibre/maplibre-gl-style-spec/dist/latest.json';
import { expect, test } from 'vitest';
import { expressionNames } from '../../core/src/gl/expressions';
import { opacityKeys } from '../src/tools/visibility';

const sections = new Map<string, unknown>(Object.entries(reference));

const keysOf = (name: string): string[] => {
	const section = sections.get(name);
	return typeof section === 'object' && section !== null
		? Object.keys(section)
		: [];
};

// These lists are copies of parts of the reference, so that a bundle does not need the reference.
test('the copied lists are the same as the reference of the style spec', () => {
	expect([...expressionNames].sort()).toEqual(
		Object.keys(reference.expression_name.values).sort(),
	);

	for (const type of Object.keys(reference.layer.type.values)) {
		const keys = keysOf(`paint_${type}`).filter(
			(key) => key.endsWith('-opacity') && !key.endsWith('-layer-opacity'),
		);
		expect(opacityKeys[type as keyof typeof opacityKeys]).toEqual(keys);
	}
});
