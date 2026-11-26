import { type Post } from '../../../src/core';
import { background } from '../designs';
import { group, type Guardian } from '../theme';
import * as m from './marks';

// A road casing must not draw over the fill of an earlier road, or the roads do not join at junctions.
const casingsFirst: Post<Guardian> = (layers) => [
	...layers.filter((layer) => layer.name === 'casing'),
	...layers.filter((layer) => layer.name !== 'casing'),
];

const land = group({
	residential: m.landResidential,
	ice: m.landIce,
	grass: m.landGrass,
	grassPark: m.landGrassPark,
	wood: m.landWood,
});

const water = group({
	waterway: m.waterWaterway,
	body: m.waterBody,
	ocean: m.waterOcean,
});

const roads = group({
	pedestrian: m.landPedestrian,
	path: m.roadPath,
	aerowayArea: m.aerowayArea,
	taxiway: m.aerowayTaxiway,
	runway: m.aerowayRunway,
	tunnels: group({
		minor: m.tunnelMinor,
		major: m.tunnelMajor,
		motorway: m.tunnelMotorway,
	}),
	surface: group(
		{
			service: m.roadService,
			minor: m.roadMinor,
			secondaryTertiary: m.roadSecondaryTertiary,
			primary: m.roadPrimary,
			trunk: m.roadTrunk,
			ramp: m.roadMotorwayRamp,
			motorway: m.roadMotorway,
		},
		{ post: casingsFirst },
	),
	rail: group({ transit: m.railTransit, rail: m.rail }),
	bridgeWaterway: m.bridgeWaterway,
});

const boundaries = group({
	state: m.boundaryState,
	country: m.boundaryCountry,
});

const labels = group({
	water: group({
		lineMajor: m.labelWaterLineMajor,
		lineMinor: m.labelWaterLineMinor,
		point: m.labelWaterPoint,
	}),
	roads: group({ other: m.labelRoadOther, motorway: m.labelRoadMotorway }),
	places: group({
		suburb: m.labelPlaceSuburb,
		other: m.labelPlaceOther,
		village: m.labelPlaceVillage,
		town: m.labelPlaceTown,
		cityMinor: m.labelPlaceCityMinor,
		capital: m.labelPlaceCapital,
		cityMajor: m.labelPlaceCityMajor,
		state: m.labelPlaceState,
		countryMinor: m.labelPlaceCountryMinor,
		countryMajor: m.labelPlaceCountryMajor,
	}),
});

/** The Protomaps basemap. Each group can render alone, or with the others. */
export const basemap = group({
	background,
	land,
	water,
	roads,
	buildings: m.building,
	boundaries,
	labels,
});
