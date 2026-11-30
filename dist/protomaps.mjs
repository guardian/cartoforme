import { a as group, o as layer$1, s as source, t as maplibre } from "./src-0ch03XlS.mjs";
import { t as themes } from "./theme-BbAdHVN-.mjs";
import { A as labelPlaceCapital$1, B as labelRoadMotorway$1, C as landGrass$1, D as landWood$1, E as landResidential$1, F as labelPlaceOther$1, G as boundaryCountry$1, H as labelWaterLineMajor$1, I as labelPlaceState$1, L as labelPlaceSuburb$1, M as labelPlaceCityMinor$1, N as labelPlaceCountryMajor$1, P as labelPlaceCountryMinor$1, R as labelPlaceTown$1, T as landPedestrian$1, U as labelWaterLineMinor$1, V as labelRoadOther$1, W as labelWaterPoint$1, _ as tunnelMajor$1, a as aerowayRunway$1, b as background, c as rail$1, d as roadMotorwayRamp$1, f as roadPath$1, g as roadTrunk$1, h as roadService$1, i as aerowayArea$1, j as labelPlaceCityMajor$1, l as roadMinor$1, m as roadSecondaryTertiary$1, n as waterOcean$1, o as aerowayTaxiway$1, p as roadPrimary$1, q as boundaryState$1, r as waterWaterway$1, s as bridgeWaterway$1, t as waterBody$1, u as roadMotorway$1, v as tunnelMinor$1, w as landIce$1, x as building$1, y as tunnelMotorway$1, z as labelPlaceVillage$1 } from "./designs-CLTNg2F6.mjs";
// src/protomaps/source.ts
const point = () => (f) => f.geometry("Point");
const line = () => (f) => f.geometry("LineString");
const polygon = () => (f) => f.geometry("Polygon");
const kind = (...values) => (f) => f.is("kind", ...values);
const kindDetail = (...values) => (f) => f.is("kind_detail", ...values);
const minZoomLte = (zoom) => (f) => f.and([
	"all",
	[
		"<=",
		["get", "min_zoom"],
		zoom
	],
	["has", "min_zoom"]
]);
const minZoomGte = (zoom) => (f) => f.and([
	"all",
	[
		">=",
		["get", "min_zoom"],
		zoom
	],
	["has", "min_zoom"]
]);
/**
* The layers of a Protomaps tileset, with the filter methods of each.
*/
const protomaps = source("protomaps", {
	type: "vector",
	url: "pmtiles://https://gdn-cdn.s3.amazonaws.com/maptiles/pmtiles/2025/20251208.pmtiles",
	attribution: "© OpenStreetMap"
}, {
	boundaries: {
		line,
		kind
	},
	buildings: {
		polygon,
		kind
	},
	earth: { polygon },
	landcover: {
		polygon,
		kind
	},
	landuse: {
		polygon,
		kind
	},
	places: {
		point,
		kind,
		kindDetail,
		minZoomLte,
		minZoomGte
	},
	roads: {
		line,
		kind,
		kindDetail
	},
	water: {
		point,
		line,
		polygon,
		kind
	}
});
// src/protomaps/plates.ts
const oceanKinds = [
	"ocean",
	"sea",
	"bay",
	"strait",
	"fjord"
];
const waterwayKinds = [
	"river",
	"stream",
	"canal",
	"ditch",
	"drain"
];
const settlements = [
	"city",
	"town",
	"village",
	"hamlet"
];
function anyOf(filter, ...branches) {
	return ["any", ...branches.map((branch) => branch(filter.clear()).value).filter((value) => value !== void 0)];
}
const landResidential = landResidential$1.id("land-residential").source(protomaps.landuse).filter((f) => f.polygon().kind("residential"));
const landIce = landIce$1.id("land-ice").source(protomaps.landcover).filter((f) => f.kind("glacier"));
const landGrass = landGrass$1.id("land-grass").source(protomaps.landcover).filter((f) => f.kind("grassland"));
const landGrassPark = landGrass$1.id("land-grass-park").source(protomaps.landuse).filter((f) => f.polygon().kind("grass", "meadow", "park", "national_park", "garden", "recreation_ground", "pitch", "playground", "nature_reserve", "allotments"));
const landWood = landWood$1.id("land-wood").source(protomaps.landuse).filter((f) => f.polygon().kind("wood", "forest"));
const landPedestrian = landPedestrian$1.id("land-pedestrian").source(protomaps.landuse).filter((f) => f.polygon().kind("pedestrian"));
const building = building$1.id("building").source(protomaps.buildings).filter((f) => f.kind("building", "building_part"));
const waterWaterway = waterWaterway$1.id("water-waterway").source(protomaps.water).filter((f) => f.line().kind(...waterwayKinds));
const waterBody = waterBody$1.id("water-body").source(protomaps.water).filter((f) => f.polygon().kind("water", "lake", "reservoir", "dock"));
const waterOcean = waterOcean$1.id("water-ocean").source(protomaps.water).filter((f) => f.kind(...oceanKinds));
const roadPath = roadPath$1.id("road-path").source(protomaps.roads).filter((f) => f.line().kind("path"));
const aerowayArea = aerowayArea$1.id("aeroway-area").source(protomaps.landuse).filter((f) => f.polygon().kind("aerodrome"));
const aerowayTaxiway = aerowayTaxiway$1.id("aeroway-taxiway").source(protomaps.roads).filter((f) => f.line().kind("aeroway").kindDetail("taxiway"));
const aerowayRunway = aerowayRunway$1.id("aeroway-runway").source(protomaps.roads).filter((f) => f.line().kind("aeroway").kindDetail("runway"));
const tunnelMinor = tunnelMinor$1.id("tunnel-minor").source(protomaps.roads).filter((f) => f.line().has("is_tunnel").kind("minor_road"));
const tunnelMajor = tunnelMajor$1.id("tunnel-major").source(protomaps.roads).filter((f) => f.line().has("is_tunnel").kind("major_road"));
const tunnelMotorway = tunnelMotorway$1.id("tunnel-motorway").source(protomaps.roads).filter((f) => f.line().has("is_tunnel").kind("highway"));
const roadService = roadService$1.id("road-service").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kind("minor_road").kindDetail("service"));
const roadMinor = roadMinor$1.id("road-minor").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kind("minor_road").isNot("kind_detail", "service"));
const roadSecondaryTertiary = roadSecondaryTertiary$1.id("road-secondary-tertiary").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kind("major_road").kindDetail("secondary", "tertiary"));
const roadPrimary = roadPrimary$1.id("road-primary").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kindDetail("primary"));
const roadTrunk = roadTrunk$1.id("road-trunk").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kindDetail("trunk"));
const roadMotorwayRamp = roadMotorwayRamp$1.id("road-motorway-ramp").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kind("highway", "major_road").has("is_link"));
const roadMotorway = roadMotorway$1.id("road-motorway").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kind("highway").hasNot("is_link"));
const rail = rail$1.id("rail").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kind("rail"));
const railTransit = rail$1.id("rail-transit").source(protomaps.roads).filter((f) => f.line().hasNot("is_tunnel").kind("rail").kindDetail("transit", "light_rail", "subway", "tram"));
const bridgeWaterway = bridgeWaterway$1.id("bridge-waterway").source(protomaps.water).filter((f) => f.line().has("bridge").kind(...waterwayKinds));
const boundaryState = boundaryState$1.id("boundary-state").source(protomaps.boundaries).filter((f) => f.line().kind("region"));
const boundaryCountry = boundaryCountry$1.id("boundary-country").source(protomaps.boundaries).filter((f) => f.line().kind("country"));
const labelWaterLineMajor = labelWaterLineMajor$1.id("label-water-line-major").source(protomaps.water).filter((f) => f.line().kind("river"));
const labelWaterLineMinor = labelWaterLineMinor$1.id("label-water-line-minor").source(protomaps.water).filter((f) => f.line().kind("canal"));
const labelWaterPoint = labelWaterPoint$1.id("label-water-point").source(protomaps.water).filter((f) => f.point());
const labelRoadOther = labelRoadOther$1.id("label-road-other").source(protomaps.roads).filter((f) => f.line().isNot("kind", "highway"));
const labelRoadMotorway = labelRoadMotorway$1.id("label-road-motorway").source(protomaps.roads).filter((f) => f.line().kind("highway"));
const labelPlaceSuburb = labelPlaceSuburb$1.id("label-place-suburb").source(protomaps.places).filter((f) => f.point().kindDetail("suburb"));
const labelPlaceOther = labelPlaceOther$1.id("label-place-other").source(protomaps.places).filter((f) => f.point().and(anyOf(f, (g) => g.kindDetail("quarter"), (g) => g.kind("locality").isNot("kind_detail", ...settlements), (g) => g.kind("neighbourhood").kindDetail("neighbourhood"))));
const labelPlaceVillage = labelPlaceVillage$1.id("label-place-village").source(protomaps.places).filter((f) => f.point().kind("locality").kindDetail("village", "hamlet"));
const labelPlaceTown = labelPlaceTown$1.id("label-place-town").source(protomaps.places).filter((f) => f.point().kind("locality").kindDetail("town"));
const labelPlaceCityMinor = labelPlaceCityMinor$1.id("label-place-city-minor").source(protomaps.places).filter((f) => f.point().kind("locality").kindDetail("city").isNot("capital", "yes").isNot("name", "City of Westminster", "City of London"));
const labelPlaceCapital = labelPlaceCapital$1.id("label-place-capital").source(protomaps.places).filter((f) => f.point().kind("locality").is("capital", "yes"));
const labelPlaceCityMajor = labelPlaceCityMajor$1.id("label-place-city-major").source(protomaps.places).filter((f) => f.point().kind("locality").kindDetail("city").isNot("capital", "yes").minZoomLte(4));
const labelPlaceState = labelPlaceState$1.id("label-place-state").source(protomaps.places).filter((f) => f.point().kind("region"));
const labelPlaceCountryMinor = labelPlaceCountryMinor$1.id("label-place-country-minor").source(protomaps.places).filter((f) => f.point().kind("country").minZoomGte(4));
const labelPlaceCountryMajor = labelPlaceCountryMajor$1.id("label-place-country-major").source(protomaps.places).filter((f) => f.point().kind("country").minZoomLte(3));
// src/protomaps/basemap.ts
const land = group({
	residential: landResidential,
	ice: landIce,
	grass: landGrass,
	grassPark: landGrassPark,
	wood: landWood
});
const water = group({
	waterway: waterWaterway,
	body: waterBody,
	ocean: waterOcean
});
const roads = group({
	pedestrian: landPedestrian,
	path: roadPath,
	aerowayArea,
	taxiway: aerowayTaxiway,
	runway: aerowayRunway,
	tunnels: group({
		minor: tunnelMinor,
		major: tunnelMajor,
		motorway: tunnelMotorway
	}),
	surface: group({
		service: roadService,
		minor: roadMinor,
		secondaryTertiary: roadSecondaryTertiary,
		primary: roadPrimary,
		trunk: roadTrunk,
		ramp: roadMotorwayRamp,
		motorway: roadMotorway
	}, { finish: (layers) => [...layers.filter((layer) => layer.name === "casing"), ...layers.filter((layer) => layer.name !== "casing")] }),
	rail: group({
		transit: railTransit,
		rail
	}),
	bridgeWaterway
});
const boundaries = group({
	state: boundaryState,
	country: boundaryCountry
});
const labels = group({
	water: group({
		lineMajor: labelWaterLineMajor,
		lineMinor: labelWaterLineMinor,
		point: labelWaterPoint
	}),
	roads: group({
		other: labelRoadOther,
		motorway: labelRoadMotorway
	}),
	places: group({
		suburb: labelPlaceSuburb,
		other: labelPlaceOther,
		village: labelPlaceVillage,
		town: labelPlaceTown,
		cityMinor: labelPlaceCityMinor,
		capital: labelPlaceCapital,
		cityMajor: labelPlaceCityMajor,
		state: labelPlaceState,
		countryMinor: labelPlaceCountryMinor,
		countryMajor: labelPlaceCountryMajor
	})
});
/**
* The Protomaps basemap. Each group can render alone, or with the others.
*/
const basemap = group({
	background,
	land,
	water,
	roads,
	buildings: building,
	boundaries,
	labels
});
// src/protomaps/layer.ts
/**
* Makes a layer of the Protomaps tiles, as `layer` of the toolkit does.
*/
function layer(gl) {
	return layer$1((theme) => {
		const { "source-layer": name, ...rest } = typeof gl === "function" ? gl(theme) : gl;
		return {
			...rest,
			source: protomaps[name]
		};
	});
}
export { aerowayArea, aerowayRunway, aerowayTaxiway, basemap, boundaryCountry, boundaryState, bridgeWaterway, building, labelPlaceCapital, labelPlaceCityMajor, labelPlaceCityMinor, labelPlaceCountryMajor, labelPlaceCountryMinor, labelPlaceOther, labelPlaceState, labelPlaceSuburb, labelPlaceTown, labelPlaceVillage, labelRoadMotorway, labelRoadOther, labelWaterLineMajor, labelWaterLineMinor, labelWaterPoint, landGrass, landGrassPark, landIce, landPedestrian, landResidential, landWood, layer, maplibre, protomaps, rail, railTransit, roadMinor, roadMotorway, roadMotorwayRamp, roadPath, roadPrimary, roadSecondaryTertiary, roadService, roadTrunk, themes, tunnelMajor, tunnelMinor, tunnelMotorway, waterBody, waterOcean, waterWaterway };
