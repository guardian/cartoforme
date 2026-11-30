import { F as Theme } from "./index-rPsOsuvF.mjs";
import { SymbolLayerSpecification } from "@maplibre/maplibre-gl-style-spec";
interface Options {
  /**
   * The text of every label.
   */
  textField: NonNullable<NonNullable<SymbolLayerSpecification['layout']>['text-field']>;
  /**
   * When `false`, each ramp of `visibility.opacity` becomes its highest value.
   */
  fade: boolean;
}
declare const spec: {
  palette: {
    white: "#ffffff";
    'gray.20': "#fafafa";
    'gray.30': "#f8f8f8";
    'gray.50': "#f2f2f2";
    'gray.70': "#ededed";
    'gray.100': "#e6e6e6";
    'gray.110': "#e2e2e2";
    'gray.140': "#dcdcdc";
    'gray.180': "#d0d0d0";
    'gray.220': "#c8c8c8";
    'gray.250': "#c0c0c0";
    'gray.270': "#bbbbbb";
    'gray.440': "#909090";
    'gray.450': "#8c8c8c";
    'gray.500': "#808080";
    'gray.560': "#707070";
    'gray.930': "#121212";
    'blue.90': "#dbebf7";
    'blue.200': "#aed6ea";
    'blue.530': "#3b8bb6";
    'green.100': "#dcefde";
    'green.150': "#cbe4ce";
    'green.320': "#96c7ba";
    'taupe.150': "#dddad4";
    'taupe.480': "#908b78";
  };
  colors: {
    halo: string;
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
    'water.fill': string;
    'water.stroke': string;
    'water.label': string;
    'road.fill': string;
    'road.casing': string;
    'road.major.fill': string;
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
  };
  faces: {
    sans: {
      letterSpacing: number;
      weights: {
        regular: string;
        bold: string;
        italic: string;
      };
    };
    headline: {
      letterSpacing: number;
      weights: {
        regular: string;
        bold: string;
      };
    };
    egyptian: {
      letterSpacing: number;
      weights: {
        regular: string;
        bold: string;
      };
    };
  };
  sizes: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  options: Options;
  resources: {
    glyphs: string;
    sprites: {
      guardian: string;
    };
  };
};
declare module '@guardian/cartoforme/core' {
  interface Register {
    spec: typeof spec;
  }
}
declare const themes: {
  light: Theme;
};
export { themes as t };