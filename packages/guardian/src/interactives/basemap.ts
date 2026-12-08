import { group } from '#core';
import { background } from '#guardian/designs';
import { casingsFirst } from '#guardian/tools';
import * as p from './plates';

const land = group({
	residential: p.landResidential,
	ice: p.landIce,
	grass: p.landGrass,
	park: p.landGrassPark,
	wood: p.landWood,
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
			pedestrian: p.landPedestrian,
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
});

const label = group({
	water: group({
		river: p.labelWaterLineMajor,
		canal: p.labelWaterLineMinor,
		body: p.labelWaterPoint,
	}),
	road: group({ other: p.labelRoadOther, motorway: p.labelRoadMotorway }),
	place: group({
		suburb: p.labelPlaceSuburb,
		other: p.labelPlaceOther,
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
});

/**
 * The interactives basemap. Each group can render alone, or with the others.
 */
export const basemap = group({
	background,
	land,
	water,
	transport,
	building: p.building,
	boundary,
	label,
}).theme({
	options: {
		textField: ['coalesce', ['get', 'name:en'], ['get', 'name']],
	},
});
