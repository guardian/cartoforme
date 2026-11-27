import { group } from 'cartoforme-core';
import { background } from '../designs';
import * as p from './plates';

const land = group({
	residential: p.landResidential,
	ice: p.landIce,
	grass: p.landGrass,
	wood: p.landWood,
});

const terrain = group({
	mountain1: p.terrainMountain1,
	mountain2: p.terrainMountain2,
	mountain3: p.terrainMountain3,
	mountain4: p.terrainMountain4,
	mountain5: p.terrainMountain5,
	mountain6: p.terrainMountain6,
});

const water = group({
	waterway: p.waterWaterway,
	body: p.waterBody,
	ocean: p.waterOcean,
});

// The minor tunnels are below the surface roads, and the other tunnels are above them.
const roads = group({
	path: p.roadPath,
	tunnelMinor: p.tunnelMinor,
	aerowayArea: p.aerowayArea,
	taxiway: p.aerowayTaxiway,
	runway: p.aerowayRunway,
	surface: group(
		{
			service: p.roadService,
			minor: p.roadMinor,
			secondaryTertiary: p.roadSecondaryTertiary,
			primary: p.roadPrimary,
			trunk: p.roadTrunk,
			ramp: p.roadMotorwayRamp,
			motorway: p.roadMotorway,
		},
		{
			// A road casing must not draw over the fill of an earlier road, or the roads do not join at junctions.
			finish: (layers) => [
				...layers.filter((layer) => layer.name === 'casing'),
				...layers.filter((layer) => layer.name !== 'casing'),
			],
		},
	),
	tunnelMajor: p.tunnelMajor,
	tunnelMotorway: p.tunnelMotorway,
	rail: p.rail,
});

const boundaries = group({
	state: p.boundaryState,
	country: p.boundaryCountry,
	disputed: p.boundaryDisputed,
});

const labels = group(
	{
		water: group({ point: p.labelWaterPoint }),
		roads: group({ other: p.labelRoadOther, motorway: p.labelRoadMotorway }),
		places: group({
			other: p.labelPlaceOther,
			suburb: p.labelPlaceSuburb,
			village: p.labelPlaceVillage,
			town: p.labelPlaceTown,
			cityMinor: p.labelPlaceCityMinor,
			capital: p.labelPlaceCapital,
			cityMajor: p.labelPlaceCityMajor,
			state: p.labelPlaceState,
			countryMinor: p.labelPlaceCountryMinor,
			countryMajor: p.labelPlaceCountryMajor,
		}),
	},
	{
		theme: {
			options: {
				textField: [
					'coalesce',
					['get', 'name:en'],
					['get', 'name_en'],
					['get', 'name'],
				],
			},
		},
	},
);

/**
 * The Graphics basemap, on the OpenMapTiles and terrain tiles of Datawrapper. Each group can
 * render alone, or with the others. To make the map style of Datawrapper, give the style
 * document to `datawrapper`.
 */
export const basemap = group({
	background,
	land,
	terrain,
	water,
	roads,
	buildings: p.building,
	bridgeWaterway: p.bridgeWaterway,
	boundaries,
	labels,
	buildings3D: p.building3D,
});
