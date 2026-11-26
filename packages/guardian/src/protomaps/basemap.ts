import { type Post, group } from 'cartoforme-core';
import { background } from '../designs';
import * as p from './plates';

// A road casing must not draw over the fill of an earlier road, or the roads do not join at junctions.
const casingsFirst: Post = (layers) => [
	...layers.filter((layer) => layer.name === 'casing'),
	...layers.filter((layer) => layer.name !== 'casing'),
];

const land = group({
	residential: p.landResidential,
	ice: p.landIce,
	grass: p.landGrass,
	grassPark: p.landGrassPark,
	wood: p.landWood,
});

const water = group({
	waterway: p.waterWaterway,
	body: p.waterBody,
	ocean: p.waterOcean,
});

const roads = group({
	pedestrian: p.landPedestrian,
	path: p.roadPath,
	aerowayArea: p.aerowayArea,
	taxiway: p.aerowayTaxiway,
	runway: p.aerowayRunway,
	tunnels: group({
		minor: p.tunnelMinor,
		major: p.tunnelMajor,
		motorway: p.tunnelMotorway,
	}),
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
		{ post: casingsFirst },
	),
	rail: group({ transit: p.railTransit, rail: p.rail }),
	bridgeWaterway: p.bridgeWaterway,
});

const boundaries = group({
	state: p.boundaryState,
	country: p.boundaryCountry,
});

const labels = group({
	water: group({
		lineMajor: p.labelWaterLineMajor,
		lineMinor: p.labelWaterLineMinor,
		point: p.labelWaterPoint,
	}),
	roads: group({ other: p.labelRoadOther, motorway: p.labelRoadMotorway }),
	places: group({
		suburb: p.labelPlaceSuburb,
		other: p.labelPlaceOther,
		village: p.labelPlaceVillage,
		town: p.labelPlaceTown,
		cityMinor: p.labelPlaceCityMinor,
		capital: p.labelPlaceCapital,
		cityMajor: p.labelPlaceCityMajor,
		state: p.labelPlaceState,
		countryMinor: p.labelPlaceCountryMinor,
		countryMajor: p.labelPlaceCountryMajor,
	}),
});

/**
 * The Protomaps basemap. Each group can render alone, or with the others.
 */
export const basemap = group({
	background,
	land,
	water,
	roads,
	buildings: p.building,
	boundaries,
	labels,
});
