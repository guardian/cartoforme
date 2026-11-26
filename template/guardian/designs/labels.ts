import { zoom, type ColorKey, type LayerPart } from '../../../src/core';
import { design } from '../theme';
import type { Guardian, GuardianTheme as Theme } from '../theme';
import { label, markers, visibility } from '../tools';

// Settings that all place labels share.
const placeLabel = ({ color, options }: Theme): LayerPart<'symbol'> => ({
	type: 'symbol',
	layout: {
		'text-field': options.textField,
		'text-justify': 'center',
		'text-max-width': 8,
		'symbol-spacing': 250,
	},
	paint: { 'text-color': color('place.label') },
});

// A label that follows a line, such as a road or a river.
const lineLabel = (
	{ color, options }: Theme,
	role: ColorKey<Guardian>,
): LayerPart<'symbol'> => ({
	type: 'symbol',
	layout: {
		'text-field': options.textField,
		'text-justify': 'center',
		'symbol-placement': 'line-center',
		'symbol-spacing': 1000,
		'text-letter-spacing': 0.15,
	},
	paint: { 'text-color': color(role) },
});

export const labelRoadOther = design(
	{ visibility, label },
	({ tools: { label }, theme }) => [
		lineLabel(theme, 'place.label'),
		label.typeface('sans'),
		label.size('sm'),
		label.halo('thick'),
		{
			minzoom: 15,
			layout: { 'text-offset': [0, 0.1], 'text-letter-spacing': 0.15 },
		},
	],
);

export const labelRoadMotorway = design(
	{ visibility, label },
	({ tools: { label }, theme }) => [
		lineLabel(theme, 'place.label'),
		label.typeface('sans'),
		label.size('sm'),
		label.halo('thick'),
		{ minzoom: 13, layout: { 'text-letter-spacing': 0.15 } },
	],
);

export const labelWaterLineMinor = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		lineLabel(theme, 'water.label'),
		label.typeface('sans'),
		label.size('sm'),
		label.halo('thick'),
		{ layout: { 'text-letter-spacing': 0.15 } },
		visibility.opacity(zoom({ 10: 0.25, 13: 1 })),
		{ minzoom: 10 },
	],
);

export const labelWaterLineMajor = design(
	{ visibility, label },
	({ tools: { label }, theme }) => [
		lineLabel(theme, 'water.label'),
		label.typeface('sans'),
		label.size('sm'),
		label.halo('thick'),
		{ minzoom: 5, maxzoom: 14, layout: { 'text-letter-spacing': 0.15 } },
	],
);

export const labelWaterPoint = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		{
			type: 'symbol',
			layout: {
				'text-field': theme.options.textField,
				'text-rotation-alignment': 'map',
			},
			paint: { 'text-color': theme.color('water.label') },
		},
		label.typeface('sans.italic'),
		label.size('sm'),
		label.halo('thick'),
		{ layout: { 'text-letter-spacing': 0.1 } },
		visibility.opacity(zoom({ 2: 0.5, 4: 0.75 })),
		{ minzoom: 2 },
	],
);

export const labelPlacePark = design(
	{ visibility, label },
	({ tools: { label }, theme }) => [
		placeLabel(theme),
		label.typeface('sans'),
		label.size('sm'),
		label.halo('thick'),
		{
			minzoom: 15,
			layout: { 'symbol-placement': 'point', 'text-letter-spacing': 0.1 },
		},
	],
);

export const labelPlaceOther = design(
	{ visibility, label },
	({ tools: { label }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface(zoom({ 0: 'sans', 15: 'sans.bold' }, 'step')),
		label.size(zoom({ 0: 'sm', 15: 'md' }, 'step')),
		{ minzoom: 14 },
	],
);

export const labelPlaceSuburb = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface(
			zoom({ 0: 'sans', 14: 'sans.bold', 15: 'headline.bold' }, 'step'),
		),
		label.size(zoom({ 0: 'sm', 14: 'md', 15: 'lg' }, 'step')),
		visibility.opacity(zoom({ 12: 0.5, 13: 1 })),
		{ minzoom: 12 },
	],
);

export const labelPlaceVillage = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface(zoom({ 0: 'sans', 14: 'sans.bold' }, 'step')),
		label.size(zoom({ 0: 'sm', 14: 'md' }, 'step')),
		visibility.opacity(zoom({ 12: 0.5, 14: 1 })),
		{ minzoom: 12 },
	],
);

export const labelPlaceTown = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface(
			zoom({ 0: 'sans', 13: 'sans.bold', 14: 'headline.bold' }, 'step'),
		),
		label.size(zoom({ 0: 'sm', 13: 'md', 14: 'lg' }, 'step')),
		visibility.opacity(zoom({ 10: 0.5, 11: 1 })),
		{ minzoom: 10 },
	],
);

export const labelPlaceCityMinor = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface(
			zoom({ 0: 'sans', 11: 'sans.bold', 13: 'headline.bold' }, 'step'),
		),
		label.size(zoom({ 0: 'sm', 12: 'md', 13: 'lg' }, 'step')),
		visibility.opacity(zoom({ 6: 0.5, 7: 1 })),
		{ minzoom: 6, maxzoom: 14 },
	],
);

export const labelPlaceCityMajor = design(
	{ visibility, label, markers },
	({ tools: { label, markers, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface(
			zoom({ 0: 'sans', 7: 'sans.bold', 12: 'headline.bold' }, 'step'),
		),
		label.size(zoom({ 0: 'sm', 9: 'md', 12: 'lg' }, 'step')),
		markers.icon(zoom({ 0: 'circle-12', 9: null }, 'step')),
		visibility.opacity(zoom({ 4: 0.5, 5: 1 })),
		{ minzoom: 4, maxzoom: 13 },
	],
);

export const labelPlaceCapital = design(
	{ visibility, label, markers },
	({ tools: { label, markers, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface(zoom({ 0: 'sans.bold', 12: 'headline.bold' }, 'step')),
		label.size(zoom({ 4: 'sm', 8: 'md', 12: 'lg' }, 'linear')),
		markers.icon(zoom({ 0: 'square-12', 12: null }, 'step')),
		markers.size(0.625),
		visibility.opacity(zoom({ 4: 0.5, 5: 1 })),
		{ minzoom: 4, maxzoom: 13 },
	],
);

export const labelPlaceState = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface('egyptian'),
		label.size(zoom({ 0: 'sm', 6: 13 }, 'step')),
		{ layout: { 'text-letter-spacing': 0.12 } },
		visibility.opacity(zoom({ 5: 0.5, 7: 1, 8: 0 })),
		{ minzoom: 5, maxzoom: 13 },
	],
);

export const labelPlaceIsland = design(
	{ visibility, label },
	({ tools: { label, visibility }, theme }) => [
		placeLabel(theme),
		label.halo('thick'),
		label.typeface('sans'),
		label.size(zoom({ 0: 'sm', 2: 'sm', 4: 'md' }, 1.4)),
		visibility.opacity(zoom({ 2: 0.5, 4: 1, 8: 1, 10: 0 })),
	],
);

// The size of a country label grows with the zoom. The face changes from sans to serif to headline.
const country = (base: number) =>
	design({ visibility, label }, ({ tools: { label, visibility }, theme }) => [
		placeLabel(theme),
		{ layout: { 'symbol-z-order': 'auto' } },
		label.halo('thick'),
		label.typeface(
			zoom({ 0: 'sans', 3: 'egyptian', 6: 'headline.bold' }, 'step'),
		),
		label.size(zoom({ 0: 'sm', 4: 13, 6: 'md', 7: 'lg' }, base)),
		visibility.opacity(zoom({ 8: 1, 9: 0 })),
	]);

export const labelPlaceCountryMinor = country(1.6);

export const labelPlaceCountryMajor = country(1.2).style(() => ({
	layout: { 'text-allow-overlap': true },
}));
