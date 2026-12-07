import { group } from '#core';
import { background } from '#guardian/designs';
import { casingsFirst } from '#guardian/tools';
import * as p from './plates';

const land = group({
	residential: p.landResidential,
	ice: p.landIce,
	grass: p.landGrass,
	wood: p.landWood,
});

const terrain = group({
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

const transport = group({
	airport: group({
		area: p.aerowayArea,
		taxiway: p.aerowayTaxiway,
		runway: p.aerowayRunway,
	}),
	tunnel: group({
		minor: p.tunnelMinor,
		major: p.tunnelMajor,
		motorway: p.tunnelMotorway,
	}),
	road: group(
		{
			path: p.roadPath,
			service: p.roadService,
			minor: p.roadMinor,
			secondaryTertiary: p.roadSecondaryTertiary,
			primary: p.roadPrimary,
			trunk: p.roadTrunk,
			ramp: p.roadMotorwayRamp,
			motorway: p.roadMotorway,
		},
		{ finish: casingsFirst },
	),
	rail: p.rail,
	bridge: group({ waterway: p.bridgeWaterway }),
});

const boundary = group({
	state: p.boundaryState,
	country: p.boundaryCountry,
	disputed: p.boundaryDisputed,
});

const label = group(
	{
		water: group({ body: p.labelWaterPoint }),
		road: group({ other: p.labelRoadOther, motorway: p.labelRoadMotorway }),
		place: group({
			other: p.labelPlaceOther,
			suburb: p.labelPlaceSuburb,
			village: p.labelPlaceVillage,
			town: p.labelPlaceTown,
			city: group({
				minor: p.labelPlaceCityMinor,
				capital: p.labelPlaceCapital,
				major: p.labelPlaceCityMajor,
			}),
			state: p.labelPlaceState,
			country: group({
				minor: p.labelPlaceCountryMinor,
				major: p.labelPlaceCountryMajor,
			}),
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
				// Disable fade-ins for all labels
				fade: false,
			},
		},
	},
);

/**
 * The Graphics basemap, on the OpenMapTiles and terrain tiles of Datawrapper.
 *
 * To make the map style of Datawrapper, give the style document to `prepareForDatawrapper`.
 */
export const basemap = group({
	background,
	land,
	terrain,
	water,
	transport,
	building: p.building,
	boundary,
	label,
	building3D: p.building3D,
});
