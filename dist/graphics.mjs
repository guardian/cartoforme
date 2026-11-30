import { a as group, o as source, r as maplibre } from "./src-DhcmC2Jl.mjs";
import { t as themes } from "./theme-BuaCVYa5.mjs";
import { A as labelPlaceCapital$1, B as labelRoadMotorway$1, C as landGrass$1, D as landWood$1, E as landResidential$1, F as labelPlaceOther$1, G as boundaryCountry$1, I as labelPlaceState$1, K as boundaryDisputed$1, L as labelPlaceSuburb$1, M as labelPlaceCityMinor$1, N as labelPlaceCountryMajor$1, O as terrainCap, P as labelPlaceCountryMinor$1, R as labelPlaceTown$1, S as building3D$1, V as labelRoadOther$1, W as labelWaterPoint$1, _ as tunnelMajor$1, a as aerowayRunway$1, b as background, c as rail$1, d as roadMotorwayRamp$1, f as roadPath$1, g as roadTrunk$1, h as roadService$1, i as aerowayArea$1, j as labelPlaceCityMajor$1, k as terrainShade, l as roadMinor$1, m as roadSecondaryTertiary$1, n as waterOcean$1, o as aerowayTaxiway$1, p as roadPrimary$1, q as boundaryState$1, r as waterWaterway$1, s as bridgeWaterway$1, t as waterBody$1, u as roadMotorway$1, v as tunnelMinor$1, w as landIce$1, x as building$1, y as tunnelMotorway$1, z as labelPlaceVillage$1 } from "./designs-D0xzBE2p.mjs";
// src/graphics/source.ts
const point = () => (f) => f.geometry("Point");
const line = () => (f) => f.geometry("LineString");
const polygon = () => (f) => f.geometry("Polygon");
const cls = (...values) => (f) => f.is("class", ...values);
const brunnel = (value) => (f) => f.is("brunnel", value);
const rankLte = (rank) => (f) => f.and([
	"all",
	[
		"<=",
		["get", "rank"],
		rank
	],
	["has", "rank"]
]);
const rankGte = (rank) => (f) => f.and([
	"all",
	[
		">=",
		["get", "rank"],
		rank
	],
	["has", "rank"]
]);
const aboveGround = () => (f) => f.and([
	"any",
	[
		">=",
		["get", "layer"],
		0
	],
	["!", ["has", "layer"]]
]);
/**
* The layers of the OpenMapTiles tileset of Datawrapper, with the filter methods of each.
* `class` is the OpenMapTiles property `class`.
*/
const openmaptiles = source("openmaptiles", {
	type: "vector",
	tiles: ["https://tiles-stg.dwcdn.net/no-cache/openmaptiles/v8/{z}/{x}/{y}.pbf"],
	minzoom: 0,
	maxzoom: 14,
	attribution: "© OpenMapTiles © OpenStreetMap contributors"
}, {
	aeroway: {
		line,
		polygon,
		class: cls
	},
	boundary: { line },
	building: {
		polygon,
		aboveGround
	},
	landcover: {
		polygon,
		class: cls
	},
	landuse: {
		polygon,
		class: cls
	},
	park: {
		polygon,
		class: cls
	},
	place: {
		point,
		class: cls,
		rankLte,
		rankGte
	},
	transportation: {
		line,
		class: cls,
		brunnel
	},
	transportation_name: {
		line,
		class: cls
	},
	water: {
		polygon,
		class: cls
	},
	water_name: {
		point,
		line,
		class: cls
	},
	waterway: {
		line,
		class: cls,
		brunnel
	}
});
/**
* The relief of the mountains of Datawrapper, in six levels of `shadow`.
*/
const terrain = source("terrain", {
	type: "vector",
	tiles: ["https://tiles-stg.dwcdn.net/no-cache/terrain/v8/{z}/{x}/{y}.pbf"],
	minzoom: 3,
	maxzoom: 10
}, { relief: { polygon } });
// src/graphics/plates.ts
const tunnel = "tunnel";
const landResidential = landResidential$1.id("land-residential").source(openmaptiles.landuse).filter((f) => f.polygon().class("residential"));
const landIce = landIce$1.id("land-ice").source(openmaptiles.landcover).filter((f) => f.class("ice"));
const landGrass = landGrass$1.id("land-grass").source(openmaptiles.landcover).filter((f) => f.class("grass").isNot("subclass", "scrub"));
const landWood = landWood$1.id("land-wood").source(openmaptiles.landcover).filter((f) => f.class("wood"));
const mountain = (level, design) => design.id(`terrain-mountain-${level}`).source(terrain.relief).filter((f) => f.is("shadow", level));
const terrainMountain1 = mountain(1, terrainCap);
const terrainMountain2 = mountain(2, terrainCap);
const terrainMountain3 = mountain(3, terrainShade).filter((f) => f.isNot("source_id", 2598, 4847, 4851));
const terrainMountain4 = mountain(4, terrainShade).filter((f) => f.isNot("source_id", 4848, 4852));
const terrainMountain5 = mountain(5, terrainShade).filter((f) => f.isNot("source_id", 4849));
const terrainMountain6 = mountain(6, terrainShade);
const waterWaterway = waterWaterway$1.id("water-waterway").source(openmaptiles.waterway).filter((f) => f.line());
const waterBody = waterBody$1.id("water-body").source(openmaptiles.water).filter((f) => f.polygon().isNot("class", "swimming_pool"));
const waterOcean = waterOcean$1.id("water-ocean").source(openmaptiles.water).filter((f) => f.class("ocean"));
const roadPath = roadPath$1.id("road-path").source(openmaptiles.transportation).filter((f) => f.line().class("path", "path_construction", "track", "track_construction"));
const aerowayArea = aerowayArea$1.id("aeroway-area").source(openmaptiles.aeroway).filter((f) => f.polygon().class("aerodrome"));
const aerowayTaxiway = aerowayTaxiway$1.id("aeroway-taxiway").source(openmaptiles.aeroway).filter((f) => f.line().class("taxiway"));
const aerowayRunway = aerowayRunway$1.id("aeroway-runway").source(openmaptiles.aeroway).filter((f) => f.line().class("runway"));
const tunnelMinor = tunnelMinor$1.pick("casing").id("tunnel-minor").source(openmaptiles.transportation).filter((f) => f.line().brunnel(tunnel).class("minor", "minor_construction"));
const tunnelMajor = tunnelMajor$1.pick("casing").id("tunnel-major").source(openmaptiles.transportation).filter((f) => f.line().brunnel(tunnel).class("secondary", "secondary_construction", "tertiary", "tertiary_construction", "primary", "primary_construction", "trunk", "trunk_construction"));
const tunnelMotorway = tunnelMotorway$1.pick("casing").id("tunnel-motorway").source(openmaptiles.transportation).filter((f) => f.line().brunnel(tunnel).class("motorway", "motorway_construction"));
const roadService = roadService$1.id("road-service").source(openmaptiles.transportation).filter((f) => f.line().isNot("brunnel", tunnel).class("service", "service_construction"));
const roadMinor = roadMinor$1.id("road-minor").source(openmaptiles.transportation).filter((f) => f.line().isNot("brunnel", tunnel).class("minor", "minor_construction"));
const roadSecondaryTertiary = roadSecondaryTertiary$1.id("road-secondary-tertiary").source(openmaptiles.transportation).filter((f) => f.line().isNot("brunnel", tunnel).class("secondary", "secondary_construction", "tertiary", "tertiary_construction"));
const roadPrimary = roadPrimary$1.id("road-primary").source(openmaptiles.transportation).filter((f) => f.line().isNot("brunnel", tunnel).class("primary", "primary_construction"));
const roadTrunk = roadTrunk$1.id("road-trunk").source(openmaptiles.transportation).filter((f) => f.line().isNot("brunnel", tunnel).and([
	"any",
	[
		"in",
		["get", "class"],
		["literal", ["trunk", "trunk_construction"]]
	],
	[
		"==",
		["get", "network"],
		"us-state"
	]
]));
const roadMotorwayRamp = roadMotorwayRamp$1.id("road-motorway-ramp").source(openmaptiles.transportation).filter((f) => f.line().isNot("brunnel", tunnel).class("motorway", "motorway_construction").is("ramp", 1));
const roadMotorway = roadMotorway$1.id("road-motorway").source(openmaptiles.transportation).filter((f) => f.line().isNot("brunnel", tunnel).class("motorway", "motorway_construction").isNot("ramp", 1));
const rail = rail$1.id("rail").source(openmaptiles.transportation).filter((f) => f.class("rail", "transit").isNot("brunnel", tunnel));
const building = building$1.id("building").source(openmaptiles.building).filter((f) => f.aboveGround());
const bridgeWaterway = bridgeWaterway$1.id("bridge-waterway").source(openmaptiles.waterway).filter((f) => f.line().brunnel("bridge"));
const boundaryState = boundaryState$1.id("boundary-state").source(openmaptiles.boundary).filter((f) => f.is("admin_level", 4).is("maritime", 0));
const boundaryCountry = boundaryCountry$1.id("boundary-country").source(openmaptiles.boundary).filter((f) => f.is("admin_level", 2).is("maritime", 0).isNot("disputed", 1));
const boundaryDisputed = boundaryDisputed$1.id("boundary-disputed").source(openmaptiles.boundary).filter((f) => f.is("admin_level", 2).is("maritime", 0).is("disputed", 1));
const labelWaterPoint = labelWaterPoint$1.id("label-water-point").source(openmaptiles.water_name).filter((f) => f.point().isNot("class", "lake", "bay"));
const labelRoadOther = labelRoadOther$1.id("label-road-other").source(openmaptiles.transportation_name).filter((f) => f.line().class("trunk", "primary", "secondary"));
const labelRoadMotorway = labelRoadMotorway$1.id("label-road-motorway").source(openmaptiles.transportation_name).filter((f) => f.line().class("motorway", "motorway_construction"));
const labelPlaceOther = labelPlaceOther$1.id("label-place-other").source(openmaptiles.place).filter((f) => f.point().isNot("class", "city", "suburb", "town", "village", "province", "country", "state", "continent"));
const labelPlaceSuburb = labelPlaceSuburb$1.id("label-place-suburb").source(openmaptiles.place).filter((f) => f.point().class("suburb").rankLte(16));
const labelPlaceVillage = labelPlaceVillage$1.id("label-place-village").source(openmaptiles.place).filter((f) => f.point().class("village"));
const labelPlaceTown = labelPlaceTown$1.id("label-place-town").source(openmaptiles.place).filter((f) => f.point().class("town").rankLte(13));
const labelPlaceCityMinor = labelPlaceCityMinor$1.id("label-place-city-minor").source(openmaptiles.place).filter((f) => f.point().class("city").isNot("capital", 2).rankGte(4).isNot("name", "City of Westminster", "City of London"));
const labelPlaceCityMajor = labelPlaceCityMajor$1.id("label-place-city-major").source(openmaptiles.place).filter((f) => f.point().class("city").isNot("capital", 2).rankLte(3));
const labelPlaceCapital = labelPlaceCapital$1.id("label-place-capital").source(openmaptiles.place).filter((f) => f.point().class("city").is("capital", 2));
const labelPlaceState = labelPlaceState$1.id("label-place-state").source(openmaptiles.place).filter((f) => f.point().class("state").rankLte(1));
const labelPlaceCountryMinor = labelPlaceCountryMinor$1.id("label-place-country-minor").source(openmaptiles.place).filter((f) => f.point().class("country").rankGte(2));
const labelPlaceCountryMajor = labelPlaceCountryMajor$1.id("label-place-country-major").source(openmaptiles.place).filter((f) => f.point().class("country").rankLte(1));
const building3D = building3D$1.id("building-3d").source(openmaptiles.building).filter((f) => f.aboveGround()).redesign(() => ({
	layout: { visibility: "none" },
	paint: {
		"fill-extrusion-height": ["get", "render_height"],
		"fill-extrusion-base": ["get", "render_min_height"]
	}
}));
// src/graphics/basemap.ts
const land = group({
	residential: landResidential,
	ice: landIce,
	grass: landGrass,
	wood: landWood
});
const terrain$1 = group({
	mountain1: terrainMountain1,
	mountain2: terrainMountain2,
	mountain3: terrainMountain3,
	mountain4: terrainMountain4,
	mountain5: terrainMountain5,
	mountain6: terrainMountain6
});
const water = group({
	waterway: waterWaterway,
	body: waterBody,
	ocean: waterOcean
});
const roads = group({
	path: roadPath,
	tunnelMinor,
	aerowayArea,
	taxiway: aerowayTaxiway,
	runway: aerowayRunway,
	surface: group({
		service: roadService,
		minor: roadMinor,
		secondaryTertiary: roadSecondaryTertiary,
		primary: roadPrimary,
		trunk: roadTrunk,
		ramp: roadMotorwayRamp,
		motorway: roadMotorway
	}, { finish: (layers) => [...layers.filter((layer) => layer.name === "casing"), ...layers.filter((layer) => layer.name !== "casing")] }),
	tunnelMajor,
	tunnelMotorway,
	rail
});
const boundaries = group({
	state: boundaryState,
	country: boundaryCountry,
	disputed: boundaryDisputed
});
const labels = group({
	water: group({ point: labelWaterPoint }),
	roads: group({
		other: labelRoadOther,
		motorway: labelRoadMotorway
	}),
	places: group({
		other: labelPlaceOther,
		suburb: labelPlaceSuburb,
		village: labelPlaceVillage,
		town: labelPlaceTown,
		cityMinor: labelPlaceCityMinor,
		capital: labelPlaceCapital,
		cityMajor: labelPlaceCityMajor,
		state: labelPlaceState,
		countryMinor: labelPlaceCountryMinor,
		countryMajor: labelPlaceCountryMajor
	})
}, { theme: { options: { textField: [
	"coalesce",
	["get", "name:en"],
	["get", "name_en"],
	["get", "name"]
] } } });
/**
* The Graphics basemap, on the OpenMapTiles and terrain tiles of Datawrapper. Each group can
* render alone, or with the others. To make the map style of Datawrapper, give the style
* document to `datawrapper`.
*/
const basemap = group({
	background,
	land,
	terrain: terrain$1,
	water,
	roads,
	buildings: building,
	bridgeWaterway,
	boundaries,
	labels,
	buildings3D: building3D
});
// src/graphics/datawrapper.ts
const ids = {
	background: "background",
	"land-residential": "landuse_residential",
	"land-ice": "landcover_ice",
	"land-grass": "landcover_grass",
	"land-wood": "landcover_wood",
	"terrain-mountain-1": "mountains_1",
	"terrain-mountain-2": "mountains_2",
	"terrain-mountain-3": "mountains_3",
	"terrain-mountain-4": "mountains_4",
	"terrain-mountain-5": "mountains_5",
	"terrain-mountain-6": "mountains_6",
	"water-waterway": "waterway",
	"water-body-outline": "water-outline",
	"water-body-fill": "water",
	"water-ocean-outline": "ocean-outline",
	"water-ocean-fill": "ocean",
	"road-path": "road_path",
	"tunnel-minor-casing": "tunnel_minor",
	"aeroway-area": "aeroway-area",
	"aeroway-taxiway": "aeroway-taxiway",
	"aeroway-runway": "aeroway-runway",
	"road-service-casing": "road_service_casing",
	"road-minor-casing": "road_minor-casing",
	"road-secondary-tertiary-casing": "road_secondary_tertiary-casing",
	"road-primary-casing": "road_primary_casing",
	"road-trunk-casing": "road_trunk-casing",
	"road-motorway-ramp-casing": "road_major_motorway_ramp-casing",
	"road-motorway-casing": "road_major_motorway-casing",
	"road-minor-fill": "road_minor",
	"road-secondary-tertiary-fill": "road_secondary_tertiary",
	"road-primary-fill": "road_primary",
	"road-trunk-fill": "road_trunk",
	"road-motorway-ramp-fill": "road_major_motorway_ramp",
	"road-motorway-fill": "road_major_motorway",
	"tunnel-major-casing": "tunnel_major",
	"tunnel-motorway-casing": "tunnel_motorway",
	"rail-dash": "railway-transit",
	"rail-line": "railway",
	building: "building",
	"bridge-waterway-casing": "waterway-bridge-case",
	"bridge-waterway-fill": "waterway-bridge",
	"boundary-state": "boundary_state",
	"boundary-country": "boundary_country",
	"boundary-disputed": "boundary_disputed",
	"label-water-point": "water_name",
	"label-road-other": "highway_name_other",
	"label-road-motorway": "highway_name_motorway",
	"label-place-other": "place_other",
	"label-place-suburb": "place_suburb",
	"label-place-village": "place_village",
	"label-place-town": "place_town",
	"label-place-city-minor": "place_label_city",
	"label-place-capital": "place_capital",
	"label-place-city-major": "place_city_large",
	"label-place-state": "place_state",
	"label-place-country-minor": "place_country_other",
	"label-place-country-major": "place_country_major",
	"building-3d": "building3d"
};
const hidden = (id, type, sourceLayer, filter) => ({
	id,
	type,
	source: "openmaptiles",
	"source-layer": sourceLayer,
	...filter === void 0 ? {} : { filter },
	layout: { visibility: "none" }
});
const bridge = (classes) => [
	"all",
	[
		"==",
		["geometry-type"],
		"LineString"
	],
	[
		"==",
		["get", "brunnel"],
		"bridge"
	],
	[
		"in",
		["get", "class"],
		["literal", classes]
	]
];
const minorBridge = bridge([
	"minor_road",
	"minor",
	"minor_construction"
]);
const majorBridge = bridge([
	"primary",
	"primary_construction",
	"secondary",
	"secondary_construction",
	"tertiary",
	"tertiary_construction",
	"trunk"
]);
const before = { "road-path": [hidden("road_path-casing", "line", "transportation", [
	"all",
	[
		"==",
		["geometry-type"],
		"LineString"
	],
	[
		"in",
		["get", "class"],
		["literal", [
			"path",
			"path_construction",
			"track",
			"track_construction"
		]]
	]
])] };
const after = {
	"land-grass": [hidden("park", "fill", "park")],
	"bridge-waterway-fill": [
		hidden("bridge_minor case", "line", "transportation", minorBridge),
		hidden("bridge_major_casing", "line", "transportation", majorBridge),
		hidden("bridge_minor", "line", "transportation", minorBridge),
		hidden("bridge_major", "line", "transportation", majorBridge)
	]
};
const copyright = "Copyright (c) 2016, KlokanTech.com & OpenMapTiles contributors. Copyright (c) 2015, CartoDB Inc. All rights reserved. Derived from 'CartoDB Basemaps' (https://github.com/CartoDB/CartoDB-basemaps) designed by Stamen and Paul Norman for CartoDB Inc., licensed under CC-BY 3.0.";
/**
* Changes a style document of the whole Graphics basemap to the structure that the map tool of
* Datawrapper needs. It changes the ids, adds the layers that Datawrapper needs but the basemap
* does not draw, and removes the cartoforme metadata. Each layer of the basemap must be in the
* document, and the document must have no other layers.
*/
function datawrapper(style) {
	const unused = new Set(Object.keys(ids));
	const unknown = [];
	const layers = style.layers.flatMap((layer) => {
		const id = ids[layer.id];
		if (id === void 0) {
			unknown.push(layer.id);
			return [];
		}
		unused.delete(layer.id);
		return [
			...before[layer.id] ?? [],
			withoutMarks({
				...layer,
				id
			}),
			...after[layer.id] ?? []
		];
	});
	if (unknown.length > 0 || unused.size > 0) throw new Error([
		"The layers of the document are not the layers of the Graphics basemap.",
		unknown.length > 0 && `Layers with no Datawrapper id: ${unknown.join(", ")}`,
		unused.size > 0 && `Layers not in the document: ${[...unused].join(", ")}`
	].filter(Boolean).join("\n"));
	return {
		...style,
		name: "Graphics",
		metadata: {
			...metadataOf(style),
			copyright
		},
		layers
	};
}
const metadataOf = (item) => typeof item.metadata === "object" && item.metadata !== null ? { ...item.metadata } : {};
function withoutMarks(layer) {
	const metadata = Object.fromEntries(Object.entries(metadataOf(layer)).filter(([key]) => !key.startsWith("cartoform:")));
	const { metadata: _, ...rest } = layer;
	return Object.keys(metadata).length === 0 ? rest : {
		...rest,
		metadata
	};
}
export { aerowayArea, aerowayRunway, aerowayTaxiway, basemap, boundaryCountry, boundaryDisputed, boundaryState, bridgeWaterway, building, building3D, datawrapper, labelPlaceCapital, labelPlaceCityMajor, labelPlaceCityMinor, labelPlaceCountryMajor, labelPlaceCountryMinor, labelPlaceOther, labelPlaceState, labelPlaceSuburb, labelPlaceTown, labelPlaceVillage, labelRoadMotorway, labelRoadOther, labelWaterPoint, landGrass, landIce, landResidential, landWood, maplibre, openmaptiles, rail, roadMinor, roadMotorway, roadMotorwayRamp, roadPath, roadPrimary, roadSecondaryTertiary, roadService, roadTrunk, terrain, terrainMountain1, terrainMountain2, terrainMountain3, terrainMountain4, terrainMountain5, terrainMountain6, themes, tunnelMajor, tunnelMinor, tunnelMotorway, waterBody, waterOcean, waterWaterway };
