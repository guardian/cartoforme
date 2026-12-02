import * as designs from '#guardian/designs';
import { openmaptiles as omt, terrain } from './source';

const tunnel = 'tunnel';

export const landResidential = designs.landResidential
	.id('land-residential')
	.source(omt.landuse)
	.filter((f) => f.polygon().class('residential'));

export const landIce = designs.landIce
	.id('land-ice')
	.source(omt.landcover)
	.filter((f) => f.class('ice'));

export const landGrass = designs.landGrass
	.id('land-grass')
	.source(omt.landcover)
	.filter((f) => f.class('grass').isNot('subclass', 'scrub'));

export const landWood = designs.landWood
	.id('land-wood')
	.source(omt.landcover)
	.filter((f) => f.class('wood'));

const mountain = (level: number, design: typeof designs.terrainCap) =>
	design
		.id(`terrain-mountain-${level}`)
		.source(terrain.relief)
		.filter((f) => f.is('shadow', level));

export const terrainMountain1 = mountain(1, designs.terrainCap);
export const terrainMountain2 = mountain(2, designs.terrainCap);
export const terrainMountain3 = mountain(3, designs.terrainShade).filter((f) =>
	f.isNot('source_id', 2598, 4847, 4851),
);
export const terrainMountain4 = mountain(4, designs.terrainShade).filter((f) =>
	f.isNot('source_id', 4848, 4852),
);
export const terrainMountain5 = mountain(5, designs.terrainShade).filter((f) =>
	f.isNot('source_id', 4849),
);
export const terrainMountain6 = mountain(6, designs.terrainShade);

export const waterWaterway = designs.waterWaterway
	.id('water-waterway')
	.source(omt.waterway)
	.filter((f) => f.line());

export const waterBody = designs.waterBody
	.id('water-body')
	.source(omt.water)
	.filter((f) => f.polygon().isNot('class', 'swimming_pool'));

export const waterOcean = designs.waterOcean
	.id('water-ocean')
	.source(omt.water)
	.filter((f) => f.class('ocean'));

export const roadPath = designs.roadPath
	.id('road-path')
	.source(omt.transportation)
	.filter((f) =>
		f.line().class('path', 'path_construction', 'track', 'track_construction'),
	);

export const aerowayArea = designs.aerowayArea
	.id('aeroway-area')
	.source(omt.aeroway)
	.filter((f) => f.polygon().class('aerodrome'));

export const aerowayTaxiway = designs.aerowayTaxiway
	.id('aeroway-taxiway')
	.source(omt.aeroway)
	.filter((f) => f.line().class('taxiway'));

export const aerowayRunway = designs.aerowayRunway
	.id('aeroway-runway')
	.source(omt.aeroway)
	.filter((f) => f.line().class('runway'));

// Each tunnel draws only its casing, as in the map style of Datawrapper.
export const tunnelMinor = designs.tunnelMinor
	.pick('casing')
	.id('tunnel-minor')
	.source(omt.transportation)
	.filter((f) => f.line().brunnel(tunnel).class('minor', 'minor_construction'));

export const tunnelMajor = designs.tunnelMajor
	.pick('casing')
	.id('tunnel-major')
	.source(omt.transportation)
	.filter((f) =>
		f
			.line()
			.brunnel(tunnel)
			.class(
				'secondary',
				'secondary_construction',
				'tertiary',
				'tertiary_construction',
				'primary',
				'primary_construction',
				'trunk',
				'trunk_construction',
			),
	);

export const tunnelMotorway = designs.tunnelMotorway
	.pick('casing')
	.id('tunnel-motorway')
	.source(omt.transportation)
	.filter((f) =>
		f.line().brunnel(tunnel).class('motorway', 'motorway_construction'),
	);

export const roadService = designs.roadService
	.id('road-service')
	.source(omt.transportation)
	.filter((f) =>
		f.line().isNot('brunnel', tunnel).class('service', 'service_construction'),
	);

export const roadMinor = designs.roadMinor
	.id('road-minor')
	.source(omt.transportation)
	.filter((f) =>
		f.line().isNot('brunnel', tunnel).class('minor', 'minor_construction'),
	);

export const roadSecondaryTertiary = designs.roadSecondaryTertiary
	.id('road-secondary-tertiary')
	.source(omt.transportation)
	.filter((f) =>
		f
			.line()
			.isNot('brunnel', tunnel)
			.class(
				'secondary',
				'secondary_construction',
				'tertiary',
				'tertiary_construction',
			),
	);

export const roadPrimary = designs.roadPrimary
	.id('road-primary')
	.source(omt.transportation)
	.filter((f) =>
		f.line().isNot('brunnel', tunnel).class('primary', 'primary_construction'),
	);

// The state highways of the US have the trunk look.
export const roadTrunk = designs.roadTrunk
	.id('road-trunk')
	.source(omt.transportation)
	.filter((f) =>
		f
			.line()
			.isNot('brunnel', tunnel)
			.and([
				'any',
				['in', ['get', 'class'], ['literal', ['trunk', 'trunk_construction']]],
				['==', ['get', 'network'], 'us-state'],
			]),
	);

export const roadMotorwayRamp = designs.roadMotorwayRamp
	.id('road-motorway-ramp')
	.source(omt.transportation)
	.filter((f) =>
		f
			.line()
			.isNot('brunnel', tunnel)
			.class('motorway', 'motorway_construction')
			.is('ramp', 1),
	);

export const roadMotorway = designs.roadMotorway
	.id('road-motorway')
	.source(omt.transportation)
	.filter((f) =>
		f
			.line()
			.isNot('brunnel', tunnel)
			.class('motorway', 'motorway_construction')
			.isNot('ramp', 1),
	);

export const rail = designs.rail
	.id('rail')
	.source(omt.transportation)
	.filter((f) => f.class('rail', 'transit').isNot('brunnel', tunnel));

export const building = designs.building
	.id('building')
	.source(omt.building)
	.filter((f) => f.aboveGround());

export const bridgeWaterway = designs.bridgeWaterway
	.id('bridge-waterway')
	.source(omt.waterway)
	.filter((f) => f.line().brunnel('bridge'));

export const boundaryState = designs.boundaryState
	.id('boundary-state')
	.source(omt.boundary)
	.filter((f) => f.is('admin_level', 4).is('maritime', 0));

export const boundaryCountry = designs.boundaryCountry
	.id('boundary-country')
	.source(omt.boundary)
	.filter((f) => f.is('admin_level', 2).is('maritime', 0).isNot('disputed', 1));

export const boundaryDisputed = designs.boundaryDisputed
	.id('boundary-disputed')
	.source(omt.boundary)
	.filter((f) => f.is('admin_level', 2).is('maritime', 0).is('disputed', 1));

export const labelWaterPoint = designs.labelWaterPoint
	.id('label-water-point')
	.source(omt.water_name)
	.filter((f) => f.point().isNot('class', 'lake', 'bay'));

export const labelRoadOther = designs.labelRoadOther
	.id('label-road-other')
	.source(omt.transportation_name)
	.filter((f) => f.line().class('trunk', 'primary', 'secondary'));

export const labelRoadMotorway = designs.labelRoadMotorway
	.id('label-road-motorway')
	.source(omt.transportation_name)
	.filter((f) => f.line().class('motorway', 'motorway_construction'));

export const labelPlaceOther = designs.labelPlaceOther
	.id('label-place-other')
	.source(omt.place)
	.filter((f) =>
		f
			.point()
			.isNot(
				'class',
				'city',
				'suburb',
				'town',
				'village',
				'province',
				'country',
				'state',
				'continent',
			),
	);

export const labelPlaceSuburb = designs.labelPlaceSuburb
	.id('label-place-suburb')
	.source(omt.place)
	.filter((f) => f.point().class('suburb').rankLte(16));

export const labelPlaceVillage = designs.labelPlaceVillage
	.id('label-place-village')
	.source(omt.place)
	.filter((f) => f.point().class('village'));

export const labelPlaceTown = designs.labelPlaceTown
	.id('label-place-town')
	.source(omt.place)
	.filter((f) => f.point().class('town').rankLte(13));

export const labelPlaceCityMinor = designs.labelPlaceCityMinor
	.id('label-place-city-minor')
	.source(omt.place)
	.filter((f) =>
		f
			.point()
			.class('city')
			.isNot('capital', 2)
			.rankGte(4)
			.isNot('name', 'City of Westminster', 'City of London'),
	);

export const labelPlaceCityMajor = designs.labelPlaceCityMajor
	.id('label-place-city-major')
	.source(omt.place)
	.filter((f) => f.point().class('city').isNot('capital', 2).rankLte(3));

export const labelPlaceCapital = designs.labelPlaceCapital
	.id('label-place-capital')
	.source(omt.place)
	.filter((f) => f.point().class('city').is('capital', 2));

export const labelPlaceState = designs.labelPlaceState
	.id('label-place-state')
	.source(omt.place)
	.filter((f) => f.point().class('state').rankLte(1));

export const labelPlaceCountryMinor = designs.labelPlaceCountryMinor
	.id('label-place-country-minor')
	.source(omt.place)
	.filter((f) => f.point().class('country').rankGte(2));

export const labelPlaceCountryMajor = designs.labelPlaceCountryMajor
	.id('label-place-country-major')
	.source(omt.place)
	.filter((f) => f.point().class('country').rankLte(1));

// It is hidden, as in the map style of Datawrapper. Datawrapper can show it.
export const building3D = designs.building3D
	.id('building-3d')
	.source(omt.building)
	.filter((f) => f.aboveGround())
	.redesign(() => ({
		layout: { visibility: 'none' },
		paint: {
			'fill-extrusion-height': ['get', 'render_height'],
			'fill-extrusion-base': ['get', 'render_min_height'],
		},
	}));
