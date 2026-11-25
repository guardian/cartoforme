import type { ExpressionFilterSpecification } from '@maplibre/maplibre-gl-style-spec';
import type { Filter, Vocabulary } from '../core';
import * as designs from '../designs';
import { protomaps } from './source';

const oceanKinds = ['ocean', 'sea', 'bay', 'strait', 'fjord'] as const;
const waterwayKinds = ['river', 'stream', 'canal', 'ditch', 'drain'] as const;
const settlements = ['city', 'town', 'village', 'hamlet'] as const;

// A filter that shows a feature if any one of the branches shows it.
function anyOf<V extends Vocabulary>(
	filter: Filter<V>,
	...branches: ((f: Filter<V>) => Filter<V>)[]
): ExpressionFilterSpecification {
	const values = branches.map((branch) => branch(filter.clear()).value);
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return ['any', ...values] as ExpressionFilterSpecification;
}

export const landResidential = designs.landResidential
	.id('land-residential')
	.source(protomaps.landuse)
	.filter((f) => f.polygon().kind('residential'));

export const landIce = designs.landIce
	.id('land-ice')
	.source(protomaps.landcover)
	.filter((f) => f.kind('glacier'));

export const landGrass = designs.landGrass
	.id('land-grass')
	.source(protomaps.landcover)
	.filter((f) => f.kind('grassland'));

export const landGrassPark = designs.landGrass
	.id('land-grass-park')
	.source(protomaps.landuse)
	.filter((f) =>
		f
			.polygon()
			.kind(
				'grass',
				'meadow',
				'park',
				'national_park',
				'garden',
				'recreation_ground',
				'pitch',
				'playground',
				'nature_reserve',
				'allotments',
			),
	);

export const landWood = designs.landWood
	.id('land-wood')
	.source(protomaps.landuse)
	.filter((f) => f.polygon().kind('wood', 'forest'));

export const landPedestrian = designs.landPedestrian
	.id('land-pedestrian')
	.source(protomaps.landuse)
	.filter((f) => f.polygon().kind('pedestrian'));

export const building = designs.building
	.id('building')
	.source(protomaps.buildings)
	.filter((f) => f.kind('building', 'building_part'));

export const waterWaterway = designs.waterWaterway
	.id('water-waterway')
	.source(protomaps.water)
	.filter((f) => f.line().kind(...waterwayKinds));

export const waterBody = designs.waterBody
	.id('water-body')
	.source(protomaps.water)
	.filter((f) => f.polygon().kind('water', 'lake', 'reservoir', 'dock'));

export const waterOcean = designs.waterOcean
	.id('water-ocean')
	.source(protomaps.water)
	.filter((f) => f.kind(...oceanKinds));

export const roadPath = designs.roadPath
	.id('road-path')
	.source(protomaps.roads)
	.filter((f) => f.line().kind('path'));

export const aerowayArea = designs.aerowayArea
	.id('aeroway-area')
	.source(protomaps.landuse)
	.filter((f) => f.polygon().kind('aerodrome'));

export const aerowayTaxiway = designs.aerowayTaxiway
	.id('aeroway-taxiway')
	.source(protomaps.roads)
	.filter((f) => f.line().kind('aeroway').kindDetail('taxiway'));

export const aerowayRunway = designs.aerowayRunway
	.id('aeroway-runway')
	.source(protomaps.roads)
	.filter((f) => f.line().kind('aeroway').kindDetail('runway'));

export const tunnelMinor = designs.tunnelMinor
	.id('tunnel-minor')
	.source(protomaps.roads)
	.filter((f) => f.line().has('is_tunnel').kind('minor_road'));

export const tunnelMajor = designs.tunnelMajor
	.id('tunnel-major')
	.source(protomaps.roads)
	.filter((f) => f.line().has('is_tunnel').kind('major_road'));

export const tunnelMotorway = designs.tunnelMotorway
	.id('tunnel-motorway')
	.source(protomaps.roads)
	.filter((f) => f.line().has('is_tunnel').kind('highway'));

export const roadService = designs.roadService
	.id('road-service')
	.source(protomaps.roads)
	.filter((f) =>
		f.line().hasNot('is_tunnel').kind('minor_road').kindDetail('service'),
	);

export const roadMinor = designs.roadMinor
	.id('road-minor')
	.source(protomaps.roads)
	.filter((f) =>
		f
			.line()
			.hasNot('is_tunnel')
			.kind('minor_road')
			.isNot('kind_detail', 'service'),
	);

export const roadSecondaryTertiary = designs.roadSecondaryTertiary
	.id('road-secondary-tertiary')
	.source(protomaps.roads)
	.filter((f) =>
		f
			.line()
			.hasNot('is_tunnel')
			.kind('major_road')
			.kindDetail('secondary', 'tertiary'),
	);

export const roadPrimary = designs.roadPrimary
	.id('road-primary')
	.source(protomaps.roads)
	.filter((f) => f.line().hasNot('is_tunnel').kindDetail('primary'));

export const roadTrunk = designs.roadTrunk
	.id('road-trunk')
	.source(protomaps.roads)
	.filter((f) => f.line().hasNot('is_tunnel').kindDetail('trunk'));

export const roadMotorwayRamp = designs.roadMotorwayRamp
	.id('road-motorway-ramp')
	.source(protomaps.roads)
	.filter((f) =>
		f.line().hasNot('is_tunnel').kind('highway', 'major_road').has('is_link'),
	);

export const roadMotorway = designs.roadMotorway
	.id('road-motorway')
	.source(protomaps.roads)
	.filter((f) =>
		f.line().hasNot('is_tunnel').kind('highway').hasNot('is_link'),
	);

export const rail = designs.rail
	.id('rail')
	.source(protomaps.roads)
	.filter((f) => f.line().hasNot('is_tunnel').kind('rail'));

export const railTransit = designs.rail
	.id('rail-transit')
	.source(protomaps.roads)
	.filter((f) =>
		f
			.line()
			.hasNot('is_tunnel')
			.kind('rail')
			.kindDetail('transit', 'light_rail', 'subway', 'tram'),
	);

export const bridgeWaterway = designs.bridgeWaterway
	.id('bridge-waterway')
	.source(protomaps.water)
	.filter((f) =>
		f
			.line()
			.has('bridge')
			.kind(...waterwayKinds),
	);

export const boundaryState = designs.boundaryState
	.id('boundary-state')
	.source(protomaps.boundaries)
	.filter((f) => f.line().kind('region'));

export const boundaryCountry = designs.boundaryCountry
	.id('boundary-country')
	.source(protomaps.boundaries)
	.filter((f) => f.line().kind('country'));

export const labelWaterLineMajor = designs.labelWaterLineMajor
	.id('label-water-line-major')
	.source(protomaps.water)
	.filter((f) => f.line().kind('river'));

export const labelWaterLineMinor = designs.labelWaterLineMinor
	.id('label-water-line-minor')
	.source(protomaps.water)
	.filter((f) => f.line().kind('canal'));

export const labelWaterPoint = designs.labelWaterPoint
	.id('label-water-point')
	.source(protomaps.water)
	.filter((f) => f.point());

export const labelRoadOther = designs.labelRoadOther
	.id('label-road-other')
	.source(protomaps.roads)
	.filter((f) => f.line().isNot('kind', 'highway'));

export const labelRoadMotorway = designs.labelRoadMotorway
	.id('label-road-motorway')
	.source(protomaps.roads)
	.filter((f) => f.line().kind('highway'));

export const labelPlaceSuburb = designs.labelPlaceSuburb
	.id('label-place-suburb')
	.source(protomaps.places)
	.filter((f) => f.point().kindDetail('suburb'));

export const labelPlaceOther = designs.labelPlaceOther
	.id('label-place-other')
	.source(protomaps.places)
	.filter((f) =>
		f.point().and(
			anyOf(
				f,
				(g) => g.kindDetail('quarter'),
				(g) => g.kind('locality').isNot('kind_detail', ...settlements),
				(g) => g.kind('neighbourhood').kindDetail('neighbourhood'),
			),
		),
	);

export const labelPlaceVillage = designs.labelPlaceVillage
	.id('label-place-village')
	.source(protomaps.places)
	.filter((f) => f.point().kind('locality').kindDetail('village', 'hamlet'));

export const labelPlaceTown = designs.labelPlaceTown
	.id('label-place-town')
	.source(protomaps.places)
	.filter((f) => f.point().kind('locality').kindDetail('town'));

export const labelPlaceCityMinor = designs.labelPlaceCityMinor
	.id('label-place-city-minor')
	.source(protomaps.places)
	.filter((f) =>
		f
			.point()
			.kind('locality')
			.kindDetail('city')
			.isNot('capital', 'yes')
			.isNot('name', 'City of Westminster', 'City of London'),
	);

export const labelPlaceCapital = designs.labelPlaceCapital
	.id('label-place-capital')
	.source(protomaps.places)
	.filter((f) => f.point().kind('locality').is('capital', 'yes'));

export const labelPlaceCityMajor = designs.labelPlaceCityMajor
	.id('label-place-city-major')
	.source(protomaps.places)
	.filter((f) =>
		f
			.point()
			.kind('locality')
			.kindDetail('city')
			.isNot('capital', 'yes')
			.minZoomLte(4),
	);

export const labelPlaceState = designs.labelPlaceState
	.id('label-place-state')
	.source(protomaps.places)
	.filter((f) => f.point().kind('region'));

export const labelPlaceCountryMinor = designs.labelPlaceCountryMinor
	.id('label-place-country-minor')
	.source(protomaps.places)
	.filter((f) => f.point().kind('country').minZoomGte(4));

export const labelPlaceCountryMajor = designs.labelPlaceCountryMajor
	.id('label-place-country-major')
	.source(protomaps.places)
	.filter((f) => f.point().kind('country').minZoomLte(3));
