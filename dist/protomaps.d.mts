import { E as Renderable, F as Theme, M as SizeKey, S as LayerInput, V as Filter, _ as LayerView, d as Group, g as Plate, k as FaceKey, l as maplibre, t as Value, y as Tool, z as SourceLayer } from "./index-rPsOsuvF.mjs";
import { t as themes } from "./theme-Ct-eJK-v.mjs";
import { n as Color, t as Join } from "./index-1reT95J9.mjs";
/**
 * The Protomaps basemap. Each group can render alone, or with the others.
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    grassPark: Plate<{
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      point: () => (f: Filter) => Filter<{}>;
      line: () => (f: Filter) => Filter<{}>;
      polygon: () => (f: Filter) => Filter<{}>;
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      point: () => (f: Filter) => Filter<{}>;
      line: () => (f: Filter) => Filter<{}>;
      polygon: () => (f: Filter) => Filter<{}>;
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      point: () => (f: Filter) => Filter<{}>;
      line: () => (f: Filter) => Filter<{}>;
      polygon: () => (f: Filter) => Filter<{}>;
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
  }>;
  roads: Group<{
    pedestrian: Plate<{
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      polygon: () => (f: Filter) => Filter<{}>;
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
    tunnels: Group<{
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
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
      major: Plate<{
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
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      }, "casing" | "fill", {
        line: () => (f: Filter) => Filter<{}>;
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
    }>;
    rail: Group<{
      transit: Plate<{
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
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
      point: () => (f: Filter) => Filter<{}>;
      line: () => (f: Filter) => Filter<{}>;
      polygon: () => (f: Filter) => Filter<{}>;
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
    kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
      kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
    }>;
  }>;
  labels: Group<{
    water: Group<{
      lineMajor: Plate<{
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
        polygon: () => (f: Filter) => Filter<{}>;
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
      lineMinor: Plate<{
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
        polygon: () => (f: Filter) => Filter<{}>;
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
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
        polygon: () => (f: Filter) => Filter<{}>;
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
      }>;
    }>;
    places: Group<{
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
      }>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
        kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
        minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
        minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
      }>;
    }>;
  }>;
}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const landGrassPark: Plate<{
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const landPedestrian: Plate<{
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  point: () => (f: Filter) => Filter<{}>;
  line: () => (f: Filter) => Filter<{}>;
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  point: () => (f: Filter) => Filter<{}>;
  line: () => (f: Filter) => Filter<{}>;
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  point: () => (f: Filter) => Filter<{}>;
  line: () => (f: Filter) => Filter<{}>;
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
}, "casing" | "fill", {
  line: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const railTransit: Plate<{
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  point: () => (f: Filter) => Filter<{}>;
  line: () => (f: Filter) => Filter<{}>;
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const labelWaterLineMajor: Plate<{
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
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
}>;
export declare const labelWaterLineMinor: Plate<{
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
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  polygon: () => (f: Filter) => Filter<{}>;
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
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
  kind: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  kindDetail: (values_0: string, ...values: string[]) => (f: Filter) => Filter<{}>;
  minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
  minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
}>;
type Values = [string, ...string[]];
declare const point: () => (f: Filter) => Filter<{}>;
declare const line: () => (f: Filter) => Filter<{}>;
declare const polygon: () => (f: Filter) => Filter<{}>;
declare const kind: (...values: Values) => (f: Filter) => Filter<{}>;
declare const kindDetail: (...values: Values) => (f: Filter) => Filter<{}>;
declare const minZoomLte: (zoom: number) => (f: Filter) => Filter<{}>;
declare const minZoomGte: (zoom: number) => (f: Filter) => Filter<{}>;
/**
 * The layers of a Protomaps tileset, with the filter methods of each.
 */
export declare const protomaps: {
  readonly boundaries: SourceLayer<{
    line: typeof line;
    kind: typeof kind;
  }>;
  readonly buildings: SourceLayer<{
    polygon: typeof polygon;
    kind: typeof kind;
  }>;
  readonly earth: SourceLayer<{
    polygon: typeof polygon;
  }>;
  readonly landcover: SourceLayer<{
    polygon: typeof polygon;
    kind: typeof kind;
  }>;
  readonly landuse: SourceLayer<{
    polygon: typeof polygon;
    kind: typeof kind;
  }>;
  readonly places: SourceLayer<{
    point: typeof point;
    kind: typeof kind;
    kindDetail: typeof kindDetail;
    minZoomLte: typeof minZoomLte;
    minZoomGte: typeof minZoomGte;
  }>;
  readonly roads: SourceLayer<{
    line: typeof line;
    kind: typeof kind;
    kindDetail: typeof kindDetail;
  }>;
  readonly water: SourceLayer<{
    point: typeof point;
    line: typeof line;
    polygon: typeof polygon;
    kind: typeof kind;
  }>;
};
type Layers = typeof protomaps;
type VocabularyOf<K extends keyof Layers> = Layers[K] extends SourceLayer<infer V> ? V : never;
type Without<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
/**
 * GL for a layer of the Protomaps tiles. `source` is set for you, and `filter` can be a function
 * of the filter methods of the `source-layer`.
 */
type ProtomapsLayer<K extends keyof Layers> = Without<LayerInput<VocabularyOf<K>>, 'source' | 'source-layer'> & {
  'source-layer': K;
};
/**
 * Makes a layer of the Protomaps tiles, as `layer` of the toolkit does.
 */
export declare function layer<K extends keyof Layers>(gl: ProtomapsLayer<K> | ((theme: Theme) => ProtomapsLayer<K>)): Renderable;
export { maplibre, themes };