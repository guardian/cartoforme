import { E as Renderable, M as SizeKey, V as Filter, _ as LayerView, d as Group, g as Plate, k as FaceKey, l as maplibre, t as Value, y as Tool, z as SourceLayer } from "./index-rPsOsuvF.mjs";
import { t as themes } from "./theme-Ct-eJK-v.mjs";
import { n as Color, t as Join } from "./index-1reT95J9.mjs";
import { StyleSpecification } from "@maplibre/maplibre-gl-style-spec";
/**
 * The Graphics basemap, on the OpenMapTiles and terrain tiles of Datawrapper. Each group can
 * render alone, or with the others. To make the map style of Datawrapper, give the style
 * document to `datawrapper`.
 */
export declare const basemap: Group<{
  background: Renderable;
  land: Group<{
    residential: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    ice: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    grass: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    wood: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
  }>;
  terrain: Group<{
    mountain1: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
    }>;
    mountain2: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
    }>;
    mountain3: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
    }>;
    mountain4: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
    }>;
    mountain5: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
    }>;
    mountain6: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
    }, never, {
      polygon: () => (f: Filter) => Filter<{}>;
    }>;
  }>;
  water: Group<{
    waterway: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
    }>;
    body: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
      outline: Tool<{
        hide: () => ({ name }: LayerView) => {
          layout: {
            visibility: "none";
          };
        } | undefined;
        width: (width: Value<number>) => ({ name }: LayerView) => {
          paint: {
            'line-width': Value<number>;
          };
        } | undefined;
      }>;
    }, "fill" | "outline", {
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    ocean: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      fills: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'fill-color': Value<string>;
            'fill-extrusion-color'?: undefined;
          };
        } | {
          paint: {
            'fill-color'?: undefined;
            'fill-extrusion-color': Value<string>;
          };
        } | undefined;
      }>;
      outline: Tool<{
        hide: () => ({ name }: LayerView) => {
          layout: {
            visibility: "none";
          };
        } | undefined;
        width: (width: Value<number>) => ({ name }: LayerView) => {
          paint: {
            'line-width': Value<number>;
          };
        } | undefined;
      }>;
    }, "fill" | "outline", {
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
  }>;
  roads: Group<{
    path: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
      roads: Tool<{
        width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
          paint: {
            'line-width': Value<number>;
          };
        };
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
    }>;
    tunnelMinor: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
      tunnels: Tool<{
        width: (width: Value<number>) => ({ name }: LayerView) => {
          paint: {
            'line-width': Value<number>;
            'line-gap-width'?: undefined;
          };
        } | {
          paint: {
            'line-width': Value<number>;
            'line-gap-width': Value<number>;
          };
        };
      }>;
    }, "casing", {
      line: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
    }>;
    aerowayArea: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    taxiway: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    runway: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
      polygon: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    surface: Group<{
      service: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        lines: Tool<{
          color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
            paint: {
              'line-color': Value<string>;
            };
          } | undefined;
          joins: (style: Join) => ({ type }: LayerView) => {
            layout: {
              'line-cap': "round";
              'line-join': "round";
            };
          } | {
            layout: {
              'line-cap': "butt";
              'line-join': "miter";
            };
          } | undefined;
        }>;
        roads: Tool<{
          width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
            paint: {
              'line-width': Value<number>;
            };
          };
        }>;
      }, "casing", {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
      }>;
      minor: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        lines: Tool<{
          color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
            paint: {
              'line-color': Value<string>;
            };
          } | undefined;
          joins: (style: Join) => ({ type }: LayerView) => {
            layout: {
              'line-cap': "round";
              'line-join': "round";
            };
          } | {
            layout: {
              'line-cap': "butt";
              'line-join': "miter";
            };
          } | undefined;
        }>;
        roads: Tool<{
          width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
            paint: {
              'line-width': Value<number>;
            };
          };
        }>;
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
      }>;
      secondaryTertiary: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        lines: Tool<{
          color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
            paint: {
              'line-color': Value<string>;
            };
          } | undefined;
          joins: (style: Join) => ({ type }: LayerView) => {
            layout: {
              'line-cap': "round";
              'line-join': "round";
            };
          } | {
            layout: {
              'line-cap': "butt";
              'line-join': "miter";
            };
          } | undefined;
        }>;
        roads: Tool<{
          width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
            paint: {
              'line-width': Value<number>;
            };
          };
        }>;
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
      }>;
      primary: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        lines: Tool<{
          color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
            paint: {
              'line-color': Value<string>;
            };
          } | undefined;
          joins: (style: Join) => ({ type }: LayerView) => {
            layout: {
              'line-cap': "round";
              'line-join': "round";
            };
          } | {
            layout: {
              'line-cap': "butt";
              'line-join': "miter";
            };
          } | undefined;
        }>;
        roads: Tool<{
          width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
            paint: {
              'line-width': Value<number>;
            };
          };
        }>;
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
      }>;
      trunk: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        lines: Tool<{
          color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
            paint: {
              'line-color': Value<string>;
            };
          } | undefined;
          joins: (style: Join) => ({ type }: LayerView) => {
            layout: {
              'line-cap': "round";
              'line-join': "round";
            };
          } | {
            layout: {
              'line-cap': "butt";
              'line-join': "miter";
            };
          } | undefined;
        }>;
        roads: Tool<{
          width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
            paint: {
              'line-width': Value<number>;
            };
          };
        }>;
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
      }>;
      ramp: Plate<{
        lines: Tool<{
          color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
            paint: {
              'line-color': Value<string>;
            };
          } | undefined;
          joins: (style: Join) => ({ type }: LayerView) => {
            layout: {
              'line-cap': "round";
              'line-join': "round";
            };
          } | {
            layout: {
              'line-cap': "butt";
              'line-join': "miter";
            };
          } | undefined;
        }>;
        roads: Tool<{
          width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
            paint: {
              'line-width': Value<number>;
            };
          };
        }>;
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
      }>;
      motorway: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        lines: Tool<{
          color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
            paint: {
              'line-color': Value<string>;
            };
          } | undefined;
          joins: (style: Join) => ({ type }: LayerView) => {
            layout: {
              'line-cap': "round";
              'line-join': "round";
            };
          } | {
            layout: {
              'line-cap': "butt";
              'line-join': "miter";
            };
          } | undefined;
        }>;
        roads: Tool<{
          width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
            paint: {
              'line-width': Value<number>;
            };
          };
        }>;
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
      }>;
    }>;
    tunnelMajor: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
      tunnels: Tool<{
        width: (width: Value<number>) => ({ name }: LayerView) => {
          paint: {
            'line-width': Value<number>;
            'line-gap-width'?: undefined;
          };
        } | {
          paint: {
            'line-width': Value<number>;
            'line-gap-width': Value<number>;
          };
        };
      }>;
    }, "casing", {
      line: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
    }>;
    tunnelMotorway: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
      tunnels: Tool<{
        width: (width: Value<number>) => ({ name }: LayerView) => {
          paint: {
            'line-width': Value<number>;
            'line-gap-width'?: undefined;
          };
        } | {
          paint: {
            'line-width': Value<number>;
            'line-gap-width': Value<number>;
          };
        };
      }>;
    }, "casing", {
      line: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
    }>;
    rail: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
    }, "dash" | "line", {
      line: () => (f: Filter) => Filter<{}>;
      class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
    }>;
  }>;
  buildings: Plate<{
    fills: Tool<{
      color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
        paint: {
          'fill-color': Value<string>;
          'fill-extrusion-color'?: undefined;
        };
      } | {
        paint: {
          'fill-color'?: undefined;
          'fill-extrusion-color': Value<string>;
        };
      } | undefined;
    }>;
  }, never, {
    polygon: () => (f: Filter) => Filter<{}>;
    aboveGround: () => (f: Filter) => Filter<{}>;
  }>;
  bridgeWaterway: Plate<{
    lines: Tool<{
      color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
        paint: {
          'line-color': Value<string>;
        };
      } | undefined;
      joins: (style: Join) => ({ type }: LayerView) => {
        layout: {
          'line-cap': "round";
          'line-join': "round";
        };
      } | {
        layout: {
          'line-cap': "butt";
          'line-join': "miter";
        };
      } | undefined;
    }>;
  }, "casing" | "fill", {
    line: () => (f: Filter) => Filter<{}>;
    class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
  }>;
  boundaries: Group<{
    state: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
    }>;
    country: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
    }>;
    disputed: Plate<{
      visibility: Tool<{
        opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
          minzoom?: number;
          maxzoom?: number;
        };
        dim: (factor: number) => ({ type, gl }: LayerView) => {
          paint: {
            [k: string]: unknown;
          };
        };
      }>;
      lines: Tool<{
        color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
          paint: {
            'line-color': Value<string>;
          };
        } | undefined;
        joins: (style: Join) => ({ type }: LayerView) => {
          layout: {
            'line-cap': "round";
            'line-join': "round";
          };
        } | {
          layout: {
            'line-cap': "butt";
            'line-join': "miter";
          };
        } | undefined;
      }>;
    }, never, {
      line: () => (f: Filter) => Filter<{}>;
    }>;
  }>;
  labels: Group<{
    water: Group<{
      point: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
    }>;
    roads: Group<{
      other: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
      motorway: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        line: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
    }>;
    places: Group<{
      other: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      suburb: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      village: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      town: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      cityMinor: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      capital: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
        markers: Tool<{
          icon: (icon: Value<string | null>) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
          hide: () => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
          size: (size: number) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      cityMajor: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
        markers: Tool<{
          icon: (icon: Value<string | null>) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
          hide: () => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
          size: (size: number) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      state: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      countryMinor: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
      countryMajor: Plate<{
        visibility: Tool<{
          opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
            minzoom?: number;
            maxzoom?: number;
          };
          dim: (factor: number) => ({ type, gl }: LayerView) => {
            paint: {
              [k: string]: unknown;
            };
          };
        }>;
        label: Tool<{
          text: (field: Value<string>) => () => {
            layout: {
              'text-field': Value<string>;
            };
          };
          typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-font': Value<never>;
              'text-letter-spacing': Value<number>;
            };
          };
          size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
            layout: {
              'text-size': Value<number>;
            };
          };
          color: (value: Value<Color>) => ({ theme }: LayerView) => {
            paint: {
              'text-color': Value<string>;
            };
          };
          halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
            paint: {
              'text-halo-color': string;
              'text-halo-width': 1 | 1.4 | 2;
              'text-halo-blur': number;
            };
          };
          hideHalo: () => () => {
            paint: {
              'text-halo-width': number;
            };
          };
        }>;
      }, never, {
        point: () => (f: Filter) => Filter<{}>;
        class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        rankLte: (rank: number) => (f: Filter) => Filter<{}>;
        rankGte: (rank: number) => (f: Filter) => Filter<{}>;
      }>;
    }>;
  }>;
  buildings3D: Plate<{
    fills: Tool<{
      color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
        paint: {
          'fill-color': Value<string>;
          'fill-extrusion-color'?: undefined;
        };
      } | {
        paint: {
          'fill-color'?: undefined;
          'fill-extrusion-color': Value<string>;
        };
      } | undefined;
    }>;
    visibility: Tool<{
      opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
        paint: {
          [k: string]: unknown;
        };
        minzoom?: number;
        maxzoom?: number;
      };
      dim: (factor: number) => ({ type, gl }: LayerView) => {
        paint: {
          [k: string]: unknown;
        };
      };
    }>;
  }, never, {
    polygon: () => (f: Filter) => Filter<{}>;
    aboveGround: () => (f: Filter) => Filter<{}>;
  }>;
}>;
/**
 * Changes a style document of the whole Graphics basemap to the structure that the map tool of
 * Datawrapper needs. It changes the ids, adds the layers that Datawrapper needs but the basemap
 * does not draw, and removes the cartoforme metadata. Each layer of the basemap must be in the
 * document, and the document must have no other layers.
 */
export declare function datawrapper(style: StyleSpecification): StyleSpecification;
export declare const landResidential: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const landIce: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const landGrass: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const landWood: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const terrainMountain1: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
}>;
export declare const terrainMountain2: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
}>;
export declare const terrainMountain3: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
}>;
export declare const terrainMountain4: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
}>;
export declare const terrainMountain5: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
}>;
export declare const terrainMountain6: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
}>;
export declare const waterWaterway: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const waterBody: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
  outline: Tool<{
    hide: () => ({ name }: LayerView) => {
      layout: {
        visibility: "none";
      };
    } | undefined;
    width: (width: Value<number>) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    } | undefined;
  }>;
}, "fill" | "outline", {
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const waterOcean: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
  outline: Tool<{
    hide: () => ({ name }: LayerView) => {
      layout: {
        visibility: "none";
      };
    } | undefined;
    width: (width: Value<number>) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    } | undefined;
  }>;
}, "fill" | "outline", {
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const roadPath: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const aerowayArea: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const aerowayTaxiway: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const aerowayRunway: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
  polygon: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const tunnelMinor: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  tunnels: Tool<{
    width: (width: Value<number>) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
        'line-gap-width'?: undefined;
      };
    } | {
      paint: {
        'line-width': Value<number>;
        'line-gap-width': Value<number>;
      };
    };
  }>;
}, "casing", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const tunnelMajor: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  tunnels: Tool<{
    width: (width: Value<number>) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
        'line-gap-width'?: undefined;
      };
    } | {
      paint: {
        'line-width': Value<number>;
        'line-gap-width': Value<number>;
      };
    };
  }>;
}, "casing", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const tunnelMotorway: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  tunnels: Tool<{
    width: (width: Value<number>) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
        'line-gap-width'?: undefined;
      };
    } | {
      paint: {
        'line-width': Value<number>;
        'line-gap-width': Value<number>;
      };
    };
  }>;
}, "casing", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const roadService: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, "casing", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const roadMinor: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const roadSecondaryTertiary: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const roadPrimary: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const roadTrunk: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const roadMotorwayRamp: Plate<{
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const roadMotorway: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
  roads: Tool<{
    width: (width: Value<number>, extra?: number) => ({ name }: LayerView) => {
      paint: {
        'line-width': Value<number>;
      };
    };
  }>;
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const rail: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, "dash" | "line", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const building: Plate<{
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
  aboveGround: () => (f: Filter) => Filter<{}>;
}>;
export declare const bridgeWaterway: Plate<{
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
}>;
export declare const boundaryState: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
}>;
export declare const boundaryCountry: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
}>;
export declare const boundaryDisputed: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  lines: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'line-color': Value<string>;
      };
    } | undefined;
    joins: (style: Join) => ({ type }: LayerView) => {
      layout: {
        'line-cap': "round";
        'line-join': "round";
      };
    } | {
      layout: {
        'line-cap': "butt";
        'line-join': "miter";
      };
    } | undefined;
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
}>;
export declare const labelWaterPoint: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const labelRoadOther: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const labelRoadMotorway: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  line: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceOther: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceSuburb: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceVillage: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceTown: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceCityMinor: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceCityMajor: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
  markers: Tool<{
    icon: (icon: Value<string | null>) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
    hide: () => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
    size: (size: number) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceCapital: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
  markers: Tool<{
    icon: (icon: Value<string | null>) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
    hide: () => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
    size: (size: number) => ({ gl }: LayerView) => Partial<import("@maplibre/maplibre-gl-style-spec").SymbolLayerSpecification>;
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceState: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceCountryMinor: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const labelPlaceCountryMajor: Plate<{
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
  label: Tool<{
    text: (field: Value<string>) => () => {
      layout: {
        'text-field': Value<string>;
      };
    };
    typeface: (face: Value<FaceKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-font': Value<never>;
        'text-letter-spacing': Value<number>;
      };
    };
    size: (size: Value<number | SizeKey>) => ({ theme }: LayerView) => {
      layout: {
        'text-size': Value<number>;
      };
    };
    color: (value: Value<Color>) => ({ theme }: LayerView) => {
      paint: {
        'text-color': Value<string>;
      };
    };
    halo: (width?: "medium" | "thick" | "thin") => ({ theme }: LayerView) => {
      paint: {
        'text-halo-color': string;
        'text-halo-width': 1 | 1.4 | 2;
        'text-halo-blur': number;
      };
    };
    hideHalo: () => () => {
      paint: {
        'text-halo-width': number;
      };
    };
  }>;
}, never, {
  point: () => (f: Filter) => Filter<{}>;
  class: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  rankLte: (rank: number) => (f: Filter) => Filter<{}>;
  rankGte: (rank: number) => (f: Filter) => Filter<{}>;
}>;
export declare const building3D: Plate<{
  fills: Tool<{
    color: (value: Value<Color>) => ({ type, theme }: LayerView) => {
      paint: {
        'fill-color': Value<string>;
        'fill-extrusion-color'?: undefined;
      };
    } | {
      paint: {
        'fill-color'?: undefined;
        'fill-extrusion-color': Value<string>;
      };
    } | undefined;
  }>;
  visibility: Tool<{
    opacity: (value: Value<number>) => ({ type, gl, theme }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
      minzoom?: number;
      maxzoom?: number;
    };
    dim: (factor: number) => ({ type, gl }: LayerView) => {
      paint: {
        [k: string]: unknown;
      };
    };
  }>;
}, never, {
  polygon: () => (f: Filter) => Filter<{}>;
  aboveGround: () => (f: Filter) => Filter<{}>;
}>;
type Values = [string, ...string[]];
declare const point: () => (f: Filter) => Filter<{}>;
declare const line: () => (f: Filter) => Filter<{}>;
declare const polygon: () => (f: Filter) => Filter<{}>;
declare const cls: (...values: Values) => (f: Filter) => Filter<{}>;
declare const brunnel: (value: 'bridge' | 'tunnel' | 'ford') => (f: Filter) => Filter<{}>;
declare const rankLte: (rank: number) => (f: Filter) => Filter<{}>;
declare const rankGte: (rank: number) => (f: Filter) => Filter<{}>;
declare const aboveGround: () => (f: Filter) => Filter<{}>;
/**
 * The layers of the OpenMapTiles tileset of Datawrapper, with the filter methods of each.
 * `class` is the OpenMapTiles property `class`.
 */
export declare const openmaptiles: {
  readonly aeroway: SourceLayer<{
    line: typeof line;
    polygon: typeof polygon;
    class: typeof cls;
  }>;
  readonly boundary: SourceLayer<{
    line: typeof line;
  }>;
  readonly building: SourceLayer<{
    polygon: typeof polygon;
    aboveGround: typeof aboveGround;
  }>;
  readonly landcover: SourceLayer<{
    polygon: typeof polygon;
    class: typeof cls;
  }>;
  readonly landuse: SourceLayer<{
    polygon: typeof polygon;
    class: typeof cls;
  }>;
  readonly park: SourceLayer<{
    polygon: typeof polygon;
    class: typeof cls;
  }>;
  readonly place: SourceLayer<{
    point: typeof point;
    class: typeof cls;
    rankLte: typeof rankLte;
    rankGte: typeof rankGte;
  }>;
  readonly transportation: SourceLayer<{
    line: typeof line;
    class: typeof cls;
    brunnel: typeof brunnel;
  }>;
  readonly transportation_name: SourceLayer<{
    line: typeof line;
    class: typeof cls;
  }>;
  readonly water: SourceLayer<{
    polygon: typeof polygon;
    class: typeof cls;
  }>;
  readonly water_name: SourceLayer<{
    point: typeof point;
    line: typeof line;
    class: typeof cls;
  }>;
  readonly waterway: SourceLayer<{
    line: typeof line;
    class: typeof cls;
    brunnel: typeof brunnel;
  }>;
};
/**
 * The relief of the mountains of Datawrapper, in six levels of `shadow`.
 */
export declare const terrain: {
  readonly relief: SourceLayer<{
    polygon: typeof polygon;
  }>;
};
export { maplibre, themes };