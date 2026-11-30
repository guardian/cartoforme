import { ExpressionFilterSpecification, ExpressionSpecification, LayerSpecification, SourceSpecification, StyleSpecification } from "@maplibre/maplibre-gl-style-spec";
type GL = ExpressionFilterSpecification;
type FilterValue = string | number | boolean;
/**
 * The values of `['geometry-type']`. Multi geometries give the single type.
 */
type GeometryType = 'Point' | 'LineString' | 'Polygon';
/**
 * The filter methods of a source layer, by name. Each method gets its arguments, then edits a filter.
 */
interface Vocabulary {
  [name: string]: (...args: never[]) => (filter: Filter) => Filter;
}
/**
 * A filter, as a list of clauses. A clause is one part of a top-level `all`. A filter that is not an
 * `all` is one clause. A clause tests a property when it reads that property and no other.
 * Each method returns a new filter.
 */
interface FilterMethods<V extends Vocabulary> {
  /**
   * The filter as GL, or `undefined` when there is no filter.
   */
  readonly value: GL | undefined;
  /**
   * Shows only features where `key` is one of `values`. This replaces the clauses that test `key`.
   */
  is(key: string, ...values: [FilterValue, ...FilterValue[]]): Filter<V>;
  /**
   * Hides features where `key` is one of `values`. This replaces the clauses that test `key`.
   */
  isNot(key: string, ...values: [FilterValue, ...FilterValue[]]): Filter<V>;
  /**
   * Shows only features that have `key`. This replaces the clauses that test `key`.
   */
  has(key: string): Filter<V>;
  /**
   * Hides features that have `key`. This replaces the clauses that test `key`.
   */
  hasNot(key: string): Filter<V>;
  /**
   * Removes the clauses that test these properties.
   */
  drop(...keys: [string, ...string[]]): Filter<V>;
  /**
   * Shows only features of these geometry types. This replaces the clauses that test the geometry type.
   */
  geometry(...types: [GeometryType, ...GeometryType[]]): Filter<V>;
  /**
   * Shows only features that also pass `filter`.
   */
  and(filter: GL): Filter<V>;
  /**
   * Also shows the features that pass `filter`.
   */
  or(filter: GL): Filter<V>;
  /**
   * Gives the filter as GL, and uses the GL that `fn` returns. `undefined` is no filter.
   */
  map(fn: (filter: GL | undefined) => GL | undefined): Filter<V>;
  /**
   * Removes all clauses. The filter methods stay.
   */
  clear(): Filter<V>;
}
type Filter<V extends Vocabulary = {}> = FilterMethods<V> & { readonly [K in keyof V]: (...args: Parameters<V[K]>) => Filter<V>; };
/**
 * A change to a filter. GL replaces the filter. A function gets the filter and returns a new one.
 */
type FilterEdit<V extends Vocabulary = {}> = GL | ((filter: Filter<V>) => Filter<V>);
declare const vocabularyKey: unique symbol;
/**
 * The data of a plate: a source, a layer of the source if it has layers, and the filter methods of that data.
 */
interface SourceLayer<V extends Vocabulary = Vocabulary> {
  readonly source: string;
  readonly 'source-layer'?: string;
  /**
   * The GL definition of the source. The printers add it to their output.
   */
  readonly definition: SourceSpecification;
  readonly [vocabularyKey]: V;
}
/**
 * Makes a source with no layers, such as a GeoJSON source.
 */
declare function source(name: string, definition: SourceSpecification): SourceLayer<{}>;
/**
 * Makes a source with layers. Each source layer has filter methods, by name. A plate on the source
 * layer can use them in `filter`, next to the generic filter methods.
 */
declare function source<S extends Record<string, Vocabulary>>(name: string, definition: SourceSpecification, layers: S): { readonly [K in keyof S]: SourceLayer<S[K]>; };
type Palette = Readonly<Record<string, `#${string}`>>;
interface FaceSpec {
  readonly letterSpacing: number;
  /**
   * The font of each weight. `regular` is the default weight.
   */
  readonly weights: Readonly<Record<string, string>> & {
    readonly regular: string;
  };
}
/**
 * The URLs that give the fonts and the icons of the layers. A printer adds them to its output
 * when a layer uses them.
 */
interface Resources {
  /**
   * The GL glyphs URL, with `{fontstack}` and `{range}`.
   */
  readonly glyphs?: string;
  /**
   * The URL of each sprite, by id. In GL, an icon of a sprite is `id:name`, such as `'guardian:circle-12'`.
   */
  readonly sprites?: Readonly<Record<string, string>>;
}
/**
 * What the values of the tokens must satisfy. Write the values with `satisfies SpecShape`.
 */
interface SpecShape {
  readonly palette: Palette;
  readonly colors: Readonly<Record<string, string>>;
  readonly faces: Readonly<Record<string, FaceSpec>>;
  readonly sizes: Readonly<Record<string, number>>;
  readonly options: object;
  readonly resources?: Resources;
}
/**
 * The project gives the type of its tokens with `declare module`. Without it, a token key is any string.
 * Give the type of the values (`typeof spec`), not the type of a theme. The type of a theme depends on this.
 */
interface Register {}
type Spec = Register extends {
  spec: infer S extends SpecShape;
} ? S : SpecShape;
type Keys<T> = keyof T & string;
/**
 * A colour role takes a palette key, a palette key with an opacity in percent after a slash
 * (`'gray.450/62.5'`), or a `#`, `rgb` or `hsl` colour. The theme checks palette keys when it is made.
 */
declare const isRawColor: (value: string) => boolean;
type ColorKey = Keys<Spec['colors']>;
type SizeKey = Keys<Spec['sizes']>;
/**
 * A family, then an optional weight: `'sans.bold'`. The weight is `regular` by default.
 */
type FaceKey = { [F in Keys<Spec['faces']>]: F | `${F}.${Keys<Spec['faces'][F]['weights']>}`; }[Keys<Spec['faces']>];
/**
 * Changes to the values of a theme. A face can change one weight and keep the others.
 */
interface ThemeChanges {
  readonly palette?: Palette;
  readonly colors?: { readonly [K in keyof Spec['colors']]?: string; };
  readonly faces?: { readonly [F in keyof Spec['faces']]?: {
    readonly letterSpacing?: number;
    readonly weights?: Partial<Spec['faces'][F]['weights']>;
  }; };
  readonly sizes?: { readonly [K in keyof Spec['sizes']]?: number; };
  readonly options?: Partial<Spec['options']>;
  /**
   * Changes to the URLs. A sprite changes by its id, and the other sprites stay.
   */
  readonly resources?: Resources;
}
interface FaceFont {
  readonly font: string;
  readonly letterSpacing: number;
}
/**
 * The tokens of a map. Make the root theme first. Make each other theme with `extend`, so that it has the same tokens.
 */
declare class Theme {
  /**
   * The values that made this theme.
   */
  readonly spec: Spec;
  readonly options: Spec['options'];
  readonly resources: Resources;
  /**
   * The colour of a role, as a hex or `rgba()` string.
   */
  readonly color: (key: ColorKey) => string;
  /**
   * The font and the letter spacing of a face.
   */
  readonly face: (key: FaceKey) => FaceFont;
  /**
   * A text size in px.
   */
  readonly size: (key: SizeKey) => number;
  constructor(spec: Spec);
  /**
   * A new theme with some values changed. A colour can use a palette key that the same changes add.
   */
  extend(changes: ThemeChanges): Theme;
}
/**
 * Makes the root theme. It must give a value to each token.
 */
declare const theme: (spec: Spec) => Theme;
/**
 * A thing that makes GL layers: a plate, a group, or a raw layer.
 */
interface Renderable {
  /**
   * Makes the GL layers. A renderable of the consumer can ignore the theme.
   */
  render(theme: Theme): LayerSpecification[];
}
/**
 * One GL layer, as a `finish` function of a group sees it.
 */
interface Rendered {
  readonly gl: LayerSpecification;
  /**
   * The name of the layer in its design, such as `'casing'`. A design with one layer has no name.
   */
  readonly name: string | undefined;
  /**
   * The path of the plate in the group, such as `'surface.minor'`.
   */
  readonly path: string;
  /**
   * The theme that made the layer. Its resources give the glyphs and the sprites of the layer.
   */
  readonly theme: Theme;
  /**
   * The definition of the source of the layer, if its plate has one.
   */
  readonly source?: SourceSpecification;
}
declare const drawKey: unique symbol;
type LayerType = LayerSpecification['type'];
/**
 * Part of a GL layer.
 */
type LayerPart<T extends LayerType = LayerType> = Partial<Extract<LayerSpecification, {
  type: T;
}>>;
/**
 * A whole layer before render.
 */
interface LayerGL {
  readonly type: LayerType;
  readonly paint: Readonly<Record<string, unknown>>;
  readonly layout: Readonly<Record<string, unknown>>;
  readonly [key: string]: unknown;
}
/**
 * A GL layer where `source` can be a source made with `source`, and `filter` can be a function.
 * A source gives the GL source and source layer, and the filter methods of its layer.
 */
type LayerInput<V extends Vocabulary = {}> = LayerSpecification extends (infer S) ? S extends unknown ? Omit<S, 'source' | 'filter'> & ('source' extends keyof S ? {
  source: string | SourceLayer<V>;
} : {}) & ('filter' extends keyof S ? {
  filter?: FilterEdit<V>;
} : {}) : never : never;
/**
 * Makes a raw layer: GL, or GL made from the theme of the render. `source` can be a
 * `SourceLayer`, and `filter` can be a function of the filter of that source layer.
 */
declare function layer<V extends Vocabulary = {}>(gl: LayerInput<V> | ((theme: Theme) => LayerInput<V>)): Renderable;
/**
 * A change to one layer: GL to put on top, a method with its arguments, a list of these, or nothing.
 * `false` is nothing, so `layer.name === 'casing' && change` changes only the casing.
 */
type Change = LayerPart | Modify | false | undefined | readonly Change[];
/**
 * One layer of a style, as a method sees it.
 */
interface LayerView {
  readonly name: string | undefined;
  readonly type: LayerType;
  /**
   * The theme of the render.
   */
  readonly theme: Theme;
  /**
   * The GL of the layer, as the changes before the method made it. Paint and layout values can be `zoom` values.
   */
  readonly gl: LayerGL;
}
/**
 * A method with its arguments.
 */
type Modify = (layer: LayerView) => Change;
type Methods = Record<string, (...args: never[]) => Modify>;
/**
 * The methods of a tool. Each keeps its arguments and gives a `Modify`.
 */
type Tool<M> = { readonly [K in keyof M]: M[K] extends ((...args: infer A) => unknown) ? (...args: A) => Modify : never; };
/**
 * Makes a tool: a group of methods that designs can use. Each method gets its arguments, then is called
 * one time for each layer that it can change. It returns `methods` as they are.
 */
declare function tool<M extends Methods>(methods: M): Tool<M>;
/**
 * The tools of a design, by name.
 */
type Tools = Record<string, Methods>;
type AnyEdit = RedesignEdit<never, never>;
type Op = {
  redesign: AnyEdit;
} | {
  pick: readonly string[];
};
interface Look {
  id?: string;
  tools: Tools;
  layers: readonly [string | undefined, AnyEdit][];
  ops: readonly Op[];
}
/**
 * A design with data: the look of a map feature, and the data that it draws.
 */
declare class Plate<M, L extends string, V extends Vocabulary = {}> implements Renderable {
  #private;
  constructor(bound: Bound, vocabulary: V);
  /**
   * Changes the look of each layer. To change only some layers, test `layer` in the function.
   */
  redesign(fn: RedesignEdit<M, L>): Plate<M, L, V>;
  /**
   * The GL id, or the prefix of the GL ids of a plate with named layers.
   */
  id(id: string): Plate<M, L, V>;
  /**
   * Changes the data to a layer of a `source`. This removes the filter.
   */
  source<W extends Vocabulary>(layer: SourceLayer<W>): Plate<M, L, W>;
  /**
   * Changes the data to a source, and a source layer if the source has layers. These are GL names. This removes the filter.
   */
  source(name: string, sourceLayer?: string): Plate<M, L, {}>;
  /**
   * Changes which features the plate draws. The filter of each layer, if it has one, applies after this filter.
   */
  filter(edit: FilterEdit<V>): Plate<M, L, V>;
  /**
   * Keeps only these layers.
   */
  pick<const P extends L>(...names: [P, ...P[]]): Plate<M, P, V>;
  /**
   * Makes the GL layers in a theme. The plate must have an `id`.
   */
  render(theme: Theme): LayerSpecification[];
  [drawKey](theme: Theme): Rendered[];
}
interface Data {
  source: string;
  'source-layer'?: string;
  definition?: SourceSpecification;
}
interface Bound extends Look {
  data: Data;
  filter?: ExpressionFilterSpecification;
}
/**
 * What `redesign` gives to its function: the tools of the design, and the layer.
 */
interface RedesignArgs<M = {}, L extends string = string> {
  /**
   * A design with one layer has no layer name.
   */
  readonly layer: {
    readonly name: L | undefined;
    readonly type: LayerType;
  };
  readonly tools: M;
  /**
   * The theme of the render.
   */
  readonly theme: Theme;
}
/**
 * Gives the changes to a layer: GL, method calls, or lists of these. The changes apply in order.
 * The function runs one time for each layer, each time the plate renders.
 */
type RedesignEdit<M = {}, L extends string = string> = (args: RedesignArgs<M, L>) => Change;
/**
 * The look of a map feature, with no data. A design draws nothing. `source` makes it a plate.
 */
declare class Design<M, L extends string> {
  #private;
  constructor(look: Look);
  /**
   * Changes the look of each layer. To change only some layers, test `layer` in the function.
   */
  redesign(fn: RedesignEdit<M, L>): Design<M, L>;
  /**
   * The GL id, or the prefix of the GL ids of a design with named layers.
   */
  id(id: string): Design<M, L>;
  /**
   * Makes a plate that draws a layer of a `source`.
   */
  source<V extends Vocabulary>(layer: SourceLayer<V>): Plate<M, L, V>;
  /**
   * Makes a plate that draws a source, and a source layer if the source has layers. These are GL names.
   */
  source(name: string, sourceLayer?: string): Plate<M, L, {}>;
  /**
   * Keeps only these layers.
   */
  pick<const P extends L>(...names: [P, ...P[]]): Design<M, P>;
}
/**
 * Makes a design from its tools and its layer. The first GL of the layer must give its `type`.
 */
declare function design<M extends Tools>(tools: M, layer: RedesignEdit<M>): Design<M, never>;
/**
 * The layers are in the order of their names. The GL id of each is the id of the plate, then `-`, then the name.
 */
declare function design<M extends Tools, N extends string>(tools: M, layers: Record<N, RedesignEdit<M>>): Design<M, N>;
declare const childrenKey: unique symbol;
declare const stateKey: unique symbol;
/**
 * The children of a group, by name. The order of the keys is the order in which they draw.
 */
type Children = Readonly<Record<string, Renderable>>;
/**
 * Changes the rendered layers of a group. It runs after the edits, and sees only the layers of its group.
 */
type Finish = (layers: Rendered[], theme: Theme) => Rendered[];
interface GroupOptions {
  /**
   * Changes to the theme of the render, for the children of the group.
   */
  readonly theme?: ThemeChanges;
  readonly finish?: Finish;
}
/**
 * The paths of the children of a group at every depth: `'labels.places.town'`. A group has its own path.
 */
type Paths<T> = { [K in keyof T & string]: T[K] extends Group<infer U> ? K | `${K}.${Paths<U>}` : K; }[keyof T & string];
/**
 * The child at a path.
 */
type Get<T, P extends string> = P extends `${infer H}.${infer R}` ? T[H & keyof T] extends Group<infer U> ? Get<U, R> : never : T[P & keyof T];
type Plates<T> = { [K in keyof T]: T[K] extends Group<infer U> ? Plates<U> : T[K]; }[keyof T];
type ToolsOf<R> = R extends Plate<infer M, infer _L, infer _V> ? M : never;
type NamesOf<R> = R extends Plate<infer _M, infer L, infer _V> ? L : never;
type GroupTools<U> = { readonly [K in U extends unknown ? keyof U : never]?: U extends Record<K, infer V> ? V : never; };
/**
 * A position next to a child of a group. New children go into the same group as that child.
 */
type Position<P extends string> = {
  before: P;
} | {
  after: P;
};
/**
 * A nestable collection of plates, raw layers and other groups.
 */
declare class Group<T> implements Renderable {
  #private;
  readonly [childrenKey]?: T;
  readonly [stateKey]: State;
  constructor(state: State);
  /**
   * Replaces the child at `path` with what `fn` returns. The paths of the group do not change.
   */
  edit<P extends Paths<T>>(path: P, fn: (child: Get<T, P>) => Renderable): Group<T>;
  /**
   * Adds children before or after the child at a path. New children go into the same group as that child.
   */
  insert(at: Position<Paths<T>>, children: Children): Group<T>;
  /**
   * Keeps only the children at these paths. The groups around them stay, with their themes and `finish` functions.
   */
  pick(...paths: [Paths<T>, ...Paths<T>[]]): Group<T>;
  /**
   * Removes the children at these paths.
   */
  omit(...paths: [Paths<T>, ...Paths<T>[]]): Group<T>;
  /**
   * Changes the look of each plate in the group, at any depth.
   */
  redesign(fn: RedesignEdit<GroupTools<ToolsOf<Plates<T>>>, NamesOf<Plates<T>>>): Group<T>;
  /**
   * Changes the theme for the children. The changes apply after the changes of the groups around it.
   */
  theme(changes: ThemeChanges): Group<T>;
  /**
   * Adds a function that changes the rendered layers. It runs after the `finish` functions that the group has.
   */
  finish(fn: Finish): Group<T>;
  /**
   * Makes the GL layers in a theme. Each id must be unique.
   */
  render(theme: Theme): LayerSpecification[];
  [drawKey](theme: Theme): Rendered[];
}
type Entry = readonly [string, Renderable];
interface State {
  readonly children: readonly Entry[];
  readonly themes: readonly ThemeChanges[];
  readonly finishes: readonly Finish[];
}
/**
 * Makes a group. A group renders with the theme of the outermost group.
 */
declare function group<C extends Children>(children: C, options?: GroupOptions): Group<C>;
/**
 * Changes to sources, by name. A change keeps the values that it does not give.
 */
type SourceChanges = Readonly<Record<string, Partial<SourceSpecification>>>;
/**
 * The top-level GL of the style document. `glyphs` and `sprite` replace the URLs of the theme.
 */
interface StyleOptions extends Partial<Omit<StyleSpecification, 'version' | 'sources' | 'layers'>> {
  /**
   * Changes to the sources of the layers. A source that no plate defines must be given in full.
   */
  readonly sources?: SourceChanges;
}
interface MountOptions {
  /**
   * The id of a layer of the map. The new layers go below it.
   */
  readonly before?: string;
  /**
   * Changes to the sources of the layers. A source that the map already has cannot change.
   */
  readonly sources?: SourceChanges;
}
/**
 * The parts of a MapLibre `Map` that the printer uses.
 */
interface MapLike {
  getStyle(): {
    readonly layers: readonly LayerSpecification[];
  } | undefined;
  getLayer(id: string): unknown;
  addLayer(layer: LayerSpecification, before?: string): unknown;
  removeLayer(id: string): unknown;
  getSource(id: string): unknown;
  addSource(id: string, source: SourceSpecification): unknown;
  removeSource(id: string): unknown;
  getGlyphs(): string | null | undefined;
  setGlyphs(url: string | null): unknown;
  getSprite(): readonly {
    readonly id: string;
    readonly url: string;
  }[];
  addSprite(id: string, url: string): unknown;
  removeSprite(id: string): unknown;
}
/**
 * The layers that a mount added to a map.
 */
interface MapView {
  /**
   * The ids of the layers at `path`, and at each path in it. With no path, all the layers.
   * `name` keeps only the layers with that name in their design, such as `'casing'`.
   */
  layers(path?: string, name?: string): string[];
  /**
   * Removes the layers, and the sources and sprites that the mount added. The glyphs URL
   * stays. Remove other layers that use these sources first, or the map cannot remove the sources.
   */
  remove(): void;
}
/**
 * Makes a complete style document. It has only the sources that the layers use. It has glyphs only
 * when a layer has text, and sprites only when a layer has icons or patterns.
 */
declare function style(item: Renderable, options?: StyleOptions): StyleSpecification;
declare function style(item: Renderable, theme: Theme, options?: StyleOptions): StyleSpecification;
/**
 * Adds the layers to a map that has loaded its style. It also adds the sources and the sprites
 * that the layers use, and the glyphs URL if the map has none. Nothing changes if the mount fails.
 */
declare function mount(map: MapLike, item: Renderable, options?: MountOptions): MapView;
declare function mount(map: MapLike, item: Renderable, theme: Theme, options?: MountOptions): MapView;
/**
 * The ids of the layers of a map at `path`, and at each path in it. It reads the paths in the
 * `metadata` of the layers, so it also finds the layers of a style document.
 */
declare function layers(map: Pick<MapLike, 'getStyle'>, path?: string, name?: string): string[];
/**
 * The MapLibre printer. It makes a style document, or adds layers to a map.
 */
declare const maplibre: {
  style: typeof style;
  mount: typeof mount;
  layers: typeof layers;
};
/**
 * `'step'`, `'linear'`, or the base of an exponential curve.
 */
type Curve = 'step' | 'linear' | number;
/**
 * A GL value: a constant, or any GL expression.
 */
type Value<T> = T | ExpressionSpecification;
/**
 * A GL expression that changes with zoom. Below the first stop, the value is the value of the first
 * stop. By default, numbers interpolate linearly and other values step.
 */
declare function zoom<T>(stops: Record<number, T>, curve?: Curve): Value<T>;
type Expr = readonly [string, ...unknown[]];
/**
 * Calls `fn` on each output of `value`, and puts the result in its place. The outputs are: a
 * constant, and each output of a GL `step`, `interpolate`, `match`, `case` or `coalesce`, at any
 * depth. Each other GL expression is one output, and `fn` gets it.
 */
declare function mapOutputs<T, U>(value: Value<T>, fn: (output: T | ExpressionSpecification) => U | Expr): Value<Exclude<U, Expr>>;
export { Register as A, source as B, LayerPart as C, Rendered as D, Renderable as E, Theme as F, Vocabulary as H, ThemeChanges as I, isRawColor as L, SizeKey as M, Spec as N, ColorKey as O, SpecShape as P, theme as R, LayerInput as S, layer as T, Filter as V, LayerView as _, MapView as a, tool as b, StyleOptions as c, Group as d, group as f, Plate as g, design as h, MapLike as i, Resources as j, FaceKey as k, maplibre as l, RedesignEdit as m, mapOutputs as n, MountOptions as o, Design as p, zoom as r, SourceChanges as s, Value as t, Finish as u, Modify as v, LayerType as w, LayerGL as x, Tool as y, SourceLayer as z };