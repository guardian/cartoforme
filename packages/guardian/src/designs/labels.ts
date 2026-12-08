import {
	type ColorKey,
	type FaceKey,
	type LayerPart,
	type SizeKey,
	type Theme,
	type Value,
	design,
	mapOutputs,
	tool,
	zoom,
} from '#core';
import { label, markers, visibility } from '#guardian/tools';

const placeEmphasis = tool({
	subject: () => label.color('place.label.subject'),
});

// A subject place has a dark marker, to match its label. Each icon in the sprite has a dark `-subject` version.
const markerEmphasis = tool({
	subject: () => () => [
		label.color('place.label.subject'),
		({ gl }): LayerPart<'symbol'> => ({
			layout: {
				'icon-image': mapOutputs(
					// oxlint-disable-next-line typescript/no-unsafe-type-assertion
					(gl.layout['icon-image'] ?? '') as Value<string>,
					(icon) => (icon === '' ? icon : `${icon}-subject`),
				),
			},
		}),
	],
});

const countryFaces = zoom<FaceKey>({
	0: 'sans',
	3: 'egyptian',
	6: 'headline.bold',
});
const countrySizes = zoom<SizeKey | number>({
	0: 'sm',
	4: 13,
	6: 'md',
	7: 'lg',
});

// A subject country is bold, and a size step bigger.
const countryEmphasis = tool({
	subject: () => () => [
		label.color('place.label.subject'),
		label.typeface(
			zoom({ 0: 'sans.bold', 3: 'egyptian.bold', 6: 'headline.bold' }),
		),
		label.size(zoom({ 0: 'md', 4: 15, 6: 'lg', 7: 'xl' })),
	],
});

const stateEmphasis = tool({
	subject: () => () => [
		label.color('place.label.subject'),
		label.typeface('egyptian.bold'),
	],
});

const waterLineEmphasis = tool({
	subject: () => label.typeface('sans.bold'),
});

const waterPointEmphasis = tool({
	subject: () => label.typeface('sans.boldItalic'),
});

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
	role: ColorKey,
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
	({ tools, theme }) => [
		lineLabel(theme, 'place.label'),
		tools.label.typeface('sans'),
		tools.label.size('sm'),
		tools.label.halo('thick'),
		{
			minzoom: 15,
			layout: { 'text-offset': [0, 0.1], 'text-letter-spacing': 0.15 },
		},
	],
);

export const labelRoadMotorway = design(
	{ visibility, label },
	({ tools, theme }) => [
		lineLabel(theme, 'place.label'),
		tools.label.typeface('sans'),
		tools.label.size('sm'),
		tools.label.halo('thick'),
		{ minzoom: 13, layout: { 'text-letter-spacing': 0.15 } },
	],
);

export const labelWaterLineMinor = design(
	{ visibility, label, emphasis: waterLineEmphasis },
	({ tools, theme }) => [
		lineLabel(theme, 'water.label'),
		tools.label.typeface('sans'),
		tools.label.size('sm'),
		tools.label.halo('thick'),
		{ layout: { 'text-letter-spacing': 0.15 } },
		tools.visibility.opacity(zoom({ 10: 0.25, 13: 1 }, 'linear')),
		{ minzoom: 10 },
	],
);

export const labelWaterLineMajor = design(
	{ visibility, label, emphasis: waterLineEmphasis },
	({ tools, theme }) => [
		lineLabel(theme, 'water.label'),
		tools.label.typeface('sans'),
		tools.label.size('sm'),
		tools.label.halo('thick'),
		{ minzoom: 5, maxzoom: 14, layout: { 'text-letter-spacing': 0.15 } },
	],
);

export const labelWaterPoint = design(
	{ visibility, label, emphasis: waterPointEmphasis },
	({ tools, theme }) => [
		{
			type: 'symbol',
			layout: {
				'text-field': theme.options.textField,
				'text-rotation-alignment': 'map',
			},
			paint: {
				'text-color': zoom({
					2: theme.color('water.label', { mix: ['background', 0.5] }),
					4: theme.color('water.label', { mix: ['background', 0.25] }),
				}),
			},
		},
		tools.label.typeface('sans.italic'),
		tools.label.size('sm'),
		tools.label.halo('thick'),
		{ layout: { 'text-letter-spacing': 0.1 } },
		{ minzoom: 2 },
	],
);

export const labelPlacePark = design(
	{ visibility, label, emphasis: placeEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.typeface('sans'),
		tools.label.size('sm'),
		tools.label.halo('thick'),
		{
			minzoom: 15,
			layout: { 'symbol-placement': 'point', 'text-letter-spacing': 0.1 },
		},
	],
);

export const labelPlaceOther = design(
	{ visibility, label, emphasis: placeEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface(zoom({ 0: 'sans', 15: 'sans.bold' })),
		tools.label.size(zoom({ 0: 'sm', 15: 'md' })),
		{ minzoom: 14 },
	],
);

export const labelPlaceSuburb = design(
	{ visibility, label, emphasis: placeEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface(
			zoom({ 0: 'sans', 14: 'sans.bold', 15: 'headline.bold' }),
		),
		tools.label.size(zoom({ 0: 'sm', 14: 'md', 15: 'lg' })),
		tools.visibility.opacity(zoom({ 12: 0.5, 13: 1 }, 'linear')),
		{ minzoom: 12 },
	],
);

export const labelPlaceVillage = design(
	{ visibility, label, emphasis: placeEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface(zoom({ 0: 'sans', 14: 'sans.bold' })),
		tools.label.size(zoom({ 0: 'sm', 14: 'md' })),
		tools.visibility.opacity(zoom({ 12: 0.5, 14: 1 }, 'linear')),
		{ minzoom: 12 },
	],
);

export const labelPlaceTown = design(
	{ visibility, label, emphasis: placeEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface(
			zoom({ 0: 'sans', 13: 'sans.bold', 14: 'headline.bold' }),
		),
		tools.label.size(zoom({ 0: 'sm', 13: 'md', 14: 'lg' })),
		tools.visibility.opacity(zoom({ 10: 0.5, 11: 1 }, 'linear')),
		{ minzoom: 10 },
	],
);

export const labelPlaceCityMinor = design(
	{ visibility, label, emphasis: placeEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface(
			zoom({ 0: 'sans', 11: 'sans.bold', 13: 'headline.bold' }),
		),
		tools.label.size(zoom({ 0: 'sm', 12: 'md', 13: 'lg' })),
		tools.visibility.opacity(zoom({ 6: 0.5, 7: 1 }, 'linear')),
		{ minzoom: 6, maxzoom: 14 },
	],
);

export const labelPlaceCityMajor = design(
	{ visibility, label, markers, emphasis: markerEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface(
			zoom({ 0: 'sans', 7: 'sans.bold', 12: 'headline.bold' }),
		),
		tools.label.size(zoom({ 0: 'sm', 9: 'md', 12: 'lg' })),
		tools.markers.icon(zoom({ 0: 'guardian:circle-12', 9: null })),
		tools.visibility.opacity(zoom({ 4: 0.5, 5: 1 }, 'linear')),
		{ minzoom: 4, maxzoom: 13 },
	],
);

export const labelPlaceCapital = design(
	{ visibility, label, markers, emphasis: markerEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface(zoom({ 0: 'sans.bold', 12: 'headline.bold' })),
		tools.label.size(zoom({ 4: 'sm', 6: 13, 8: 'md', 10: 15, 12: 'lg' })),
		tools.markers.icon(zoom({ 0: 'guardian:square-12', 12: null })),
		tools.markers.size(0.625),
		tools.visibility.opacity(zoom({ 4: 0.5, 5: 1 }, 'linear')),
		{ minzoom: 4, maxzoom: 13 },
	],
);

export const labelPlaceState = design(
	{ visibility, label, emphasis: stateEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface('egyptian'),
		tools.label.size(zoom({ 0: 'sm', 6: 13 })),
		{ layout: { 'text-letter-spacing': 0.12 } },
		tools.visibility.opacity(zoom({ 5: 0.5, 7: 1, 8: 0 }, 'linear')),
		{ minzoom: 5, maxzoom: 13 },
	],
);

export const labelPlaceIsland = design(
	{ visibility, label, emphasis: placeEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		tools.label.halo('thick'),
		tools.label.typeface('sans'),
		tools.label.size(zoom({ 0: 'sm', 3: 13, 4: 'md' })),
		tools.visibility.opacity(zoom({ 2: 0.5, 4: 1, 8: 1, 10: 0 }, 'linear')),
	],
);

export const labelPlaceCountryMinor = design(
	{ visibility, label, emphasis: countryEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		{ layout: { 'symbol-z-order': 'auto' } },
		tools.label.halo('thick'),
		tools.label.typeface(countryFaces),
		tools.label.size(countrySizes),
		tools.visibility.opacity(zoom({ 8: 1, 9: 0 }, 'linear')),
	],
);

export const labelPlaceCountryMajor = design(
	{ visibility, label, emphasis: countryEmphasis },
	({ tools, theme }) => [
		placeLabel(theme),
		{ layout: { 'symbol-z-order': 'auto' } },
		tools.label.halo('thick'),
		tools.label.typeface(countryFaces),
		tools.label.size(countrySizes),
		tools.visibility.opacity(zoom({ 8: 1, 9: 0 }, 'linear')),
		{ layout: { 'text-allow-overlap': true } },
	],
);
