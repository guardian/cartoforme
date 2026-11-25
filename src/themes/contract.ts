import type { SymbolLayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import { system, type Theme } from '../core/theme';

export interface Colors {
	/** The outline around label text. */
	halo: string;

	/** The background of the map. */
	'land.fill': string;
	'landuse.residential.fill': string;
	'pedestrian.fill': string;
	'pedestrian.stroke': string;
	'ice.fill': string;
	'mountain.cap.fill': string;
	'mountain.shade.fill': string;
	'grass.fill': string;
	'wood.fill': string;
	'park.fill': string;

	'building.fill': string;
	'building.stroke': string;
	'building.extruded.fill': string;

	/** Water areas, and the fill of waterway bridges. */
	'water.fill': string;
	/** The edges of water areas, and waterways. */
	'water.stroke': string;
	'water.label': string;

	/** Minor and major roads, taxiways and runways. */
	'road.fill': string;
	/** The casing of minor roads, of major roads below zoom 11, and of tunnels. */
	'road.casing': string;
	/** Motorways and ramps, from zoom 10. */
	'road.major.fill': string;
	/** The casing of major roads, from zoom 11. */
	'road.major.casing': string;
	'road.tunnel.fill': string;
	'path.fill': string;
	'rail.line': string;
	'bridge.casing': string;
	'aeroway.fill': string;
	'aeroway.stroke': string;

	'boundary.state.line': string;
	'boundary.country.line': string;
	'boundary.country.casing': string;

	'place.label': string;
	'place.label.strong': string;
}

export interface Faces {
	sans: 'regular' | 'bold' | 'italic';
	headline: 'regular' | 'bold';
	egyptian: 'regular' | 'bold';
}

export interface Sizes {
	sm: number;
	md: number;
	lg: number;
	xl: number;
}

export interface Options {
	/** The text of every label. */
	textField: NonNullable<
		NonNullable<SymbolLayerSpecification['layout']>['text-field']
	>;
	/** When `false`, each ramp of `visibility.opacity` becomes its highest value. */
	fade: boolean;
}

export interface Guardian {
	colors: Colors;
	faces: Faces;
	sizes: Sizes;
	options: Options;
}

export type GuardianTheme = Theme<Guardian>;

export const guardian = system<Guardian>();
