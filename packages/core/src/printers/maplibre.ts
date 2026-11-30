import type {
	LayerSpecification,
	SourceSpecification,
	StyleSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import {
	drawOf,
	nameKey,
	pathKey,
	stamp,
	unique,
	type Renderable,
	type Rendered,
} from '../renderable';
import { Theme, bareTheme } from '../theme';

/**
 * Changes to sources, by name. A change keeps the values that it does not give.
 */
export type SourceChanges = Readonly<
	Record<string, Partial<SourceSpecification>>
>;

/**
 * The top-level GL of the style document. `glyphs` and `sprite` replace the URLs of the theme.
 */
export interface StyleOptions extends Partial<
	Omit<StyleSpecification, 'version' | 'sources' | 'layers'>
> {
	/**
	 * Changes to the sources of the layers. A source that no plate defines must be given in full.
	 */
	readonly sources?: SourceChanges;
}

export interface MountOptions {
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
export interface MapLike {
	getStyle(): { readonly layers: readonly LayerSpecification[] } | undefined;
	getLayer(id: string): unknown;
	addLayer(layer: LayerSpecification, before?: string): unknown;
	removeLayer(id: string): unknown;
	getSource(id: string): unknown;
	addSource(id: string, source: SourceSpecification): unknown;
	removeSource(id: string): unknown;
	getGlyphs(): string | null | undefined;
	setGlyphs(url: string | null): unknown;
	getSprite(): readonly { readonly id: string; readonly url: string }[];
	addSprite(id: string, url: string): unknown;
	removeSprite(id: string): unknown;
}

/**
 * The layers that a mount added to a map.
 */
export interface MapView {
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
function style(item: Renderable, options?: StyleOptions): StyleSpecification;
function style(
	item: Renderable,
	theme: Theme,
	options?: StyleOptions,
): StyleSpecification;
function style(
	item: Renderable,
	themeOrOptions?: Theme | StyleOptions,
	more: StyleOptions = {},
): StyleSpecification {
	const [theme, options] =
		themeOrOptions instanceof Theme
			? [themeOrOptions, more]
			: [bareTheme, themeOrOptions ?? {}];
	const { sources: changes, glyphs, sprite, ...document } = options;
	const layers = drawn(item, theme);

	const sources: Record<string, SourceSpecification> = {};

	for (const [name, definition] of sourcesOf(layers, changes)) {
		const hint = 'Give it in `sources`.';
		sources[name] = complete(name, definition, changes?.[name], hint);
	}

	const glyphsUrl = glyphs ?? glyphsOf(layers);
	const spriteValue = sprite ?? spriteOf(layers);

	return {
		version: 8,
		...document,
		...(glyphsUrl === undefined ? {} : { glyphs: glyphsUrl }),
		...(spriteValue === undefined ? {} : { sprite: spriteValue }),
		sources,
		layers: layers.map(stamp),
	};
}

/**
 * Adds the layers to a map that has loaded its style. It also adds the sources and the sprites
 * that the layers use, and the glyphs URL if the map has none. Nothing changes if the mount fails.
 */
function mount(map: MapLike, item: Renderable, options?: MountOptions): MapView;
function mount(
	map: MapLike,
	item: Renderable,
	theme: Theme,
	options?: MountOptions,
): MapView;
function mount(
	map: MapLike,
	item: Renderable,
	themeOrOptions?: Theme | MountOptions,
	more: MountOptions = {},
): MapView {
	const [theme, options] =
		themeOrOptions instanceof Theme
			? [themeOrOptions, more]
			: [bareTheme, themeOrOptions ?? {}];
	const { before, sources: changes } = options;
	const layers = drawn(item, theme);
	const gls = layers.map(stamp);

	if (before !== undefined && map.getLayer(before) === undefined) {
		throw new Error(`The map has no layer "${before}" to go before.`);
	}

	for (const gl of gls) {
		if (map.getLayer(gl.id) !== undefined) {
			throw new Error(
				`The map already has a layer "${gl.id}". To find the layers of a style document, use \`maplibre.layers\`.`,
			);
		}
	}

	const sources: [string, SourceSpecification][] = [];

	for (const [name, definition] of sourcesOf(layers, changes)) {
		const change = changes?.[name];

		if (map.getSource(name) === undefined) {
			const hint = 'Give it in `sources`, or add it to the map.';
			sources.push([name, complete(name, definition, change, hint)]);
		} else if (change !== undefined) {
			throw new Error(
				`The map already has the source "${name}", so its change has no effect. Change it with the API of the map.`,
			);
		}
	}

	const glyphs = glyphsOf(layers);
	const previous = map.getGlyphs() ?? '';

	if (glyphs !== undefined && previous !== '' && previous !== glyphs) {
		throw new Error(
			`The map has the glyphs URL "${previous}", but the layers need "${glyphs}". A map has one glyphs URL. To use the URL of the layers, call \`map.setGlyphs\` before the mount.`,
		);
	}

	const current = map.getSprite();
	const sprites: [string, string][] = [];

	for (const [id, url] of spritesOf(layers)) {
		const known = current.find((sprite) => sprite.id === id);

		if (known === undefined) {
			sprites.push([id, url]);
		} else if (known.url !== url) {
			throw new Error(
				`The map has the sprite "${id}" with the URL "${known.url}", but the layers need "${url}".`,
			);
		}
	}

	for (const [name, definition] of sources) {
		map.addSource(name, definition);
	}

	if (glyphs !== undefined && previous === '') {
		map.setGlyphs(glyphs);
	}

	for (const [id, url] of sprites) {
		map.addSprite(id, url);
	}

	for (const gl of gls) {
		map.addLayer(gl, before);
	}

	let removed = false;

	return {
		layers: (path, name) =>
			layers
				.filter((layer) => matches(layer.path, layer.name, path, name))
				.map(({ gl }) => gl.id),

		remove: () => {
			if (removed) {
				return;
			}

			removed = true;

			for (const gl of gls) {
				if (map.getLayer(gl.id) !== undefined) {
					map.removeLayer(gl.id);
				}
			}

			for (const [id] of sprites) {
				map.removeSprite(id);
			}

			for (const [name] of sources) {
				map.removeSource(name);
			}
		},
	};
}

/**
 * The ids of the layers of a map at `path`, and at each path in it. It reads the paths in the
 * `metadata` of the layers, so it also finds the layers of a style document.
 */
function layers(
	map: Pick<MapLike, 'getStyle'>,
	path?: string,
	name?: string,
): string[] {
	return (map.getStyle()?.layers ?? [])
		.filter((gl) => {
			const marks = marksOf(gl);
			return marks !== undefined && matches(marks.path, marks.name, path, name);
		})
		.map((gl) => gl.id);
}

/**
 * The MapLibre printer. It makes a style document, or adds layers to a map.
 */
export const maplibre = { style, mount, layers };

const drawn = (item: Renderable, theme: Theme): Rendered[] =>
	unique(drawOf(item, theme));

function matches(
	path: string,
	name: string | undefined,
	wantPath: string | undefined,
	wantName: string | undefined,
): boolean {
	const inPath =
		wantPath === undefined ||
		wantPath === '' ||
		path === wantPath ||
		path.startsWith(`${wantPath}.`);

	return inPath && (wantName === undefined || name === wantName);
}

function marksOf(
	gl: LayerSpecification,
): { path: string; name: string | undefined } | undefined {
	const { metadata } = gl;

	if (typeof metadata !== 'object' || metadata === null) {
		return undefined;
	}

	const path: unknown = Reflect.get(metadata, pathKey);
	const name: unknown = Reflect.get(metadata, nameKey);

	if (typeof path !== 'string' && typeof name !== 'string') {
		return undefined;
	}

	return {
		path: typeof path === 'string' ? path : '',
		name: typeof name === 'string' ? name : undefined,
	};
}

const sourceOf = (gl: LayerSpecification): string | undefined =>
	'source' in gl ? gl.source : undefined;

const hasText = (gl: LayerSpecification): boolean =>
	gl.type === 'symbol' && gl.layout?.['text-field'] !== undefined;

const imageKeys = [
	'icon-image',
	'background-pattern',
	'fill-pattern',
	'fill-extrusion-pattern',
	'line-pattern',
];

const hasIcons = (gl: LayerSpecification): boolean =>
	[...Object.keys(gl.layout ?? {}), ...Object.keys(gl.paint ?? {})].some(
		(key) => imageKeys.includes(key),
	);

function glyphsOf(layers: readonly Rendered[]): string | undefined {
	let glyphs: string | undefined;

	for (const { gl, theme } of layers) {
		if (!hasText(gl)) {
			continue;
		}

		const url = theme.resources.glyphs;

		if (url === undefined) {
			throw new Error(
				`The layer "${gl.id}" has text, but its theme has no glyphs URL. Give it in \`resources.glyphs\`.`,
			);
		}

		if (glyphs !== undefined && glyphs !== url) {
			throw new Error(
				`The layers use two glyphs URLs, "${glyphs}" and "${url}". A map has one glyphs URL.`,
			);
		}

		glyphs = url;
	}

	return glyphs;
}

function spritesOf(layers: readonly Rendered[]): Map<string, string> {
	const sprites = new Map<string, string>();

	for (const { gl, theme } of layers) {
		if (!hasIcons(gl)) {
			continue;
		}

		const entries = Object.entries(theme.resources.sprites ?? {});

		if (entries.length === 0) {
			throw new Error(
				`The layer "${gl.id}" has icons, but its theme has no sprites. Give them in \`resources.sprites\`.`,
			);
		}

		for (const [id, url] of entries) {
			const known = sprites.get(id);

			if (known !== undefined && known !== url) {
				throw new Error(
					`The layers use two URLs for the sprite "${id}", "${known}" and "${url}".`,
				);
			}

			sprites.set(id, url);
		}
	}

	return sprites;
}

function spriteOf(
	layers: readonly Rendered[],
): StyleSpecification['sprite'] | undefined {
	const sprites = [...spritesOf(layers)].map(([id, url]) => ({ id, url }));
	return sprites.length === 0 ? undefined : sprites;
}

// The sources of the layers, in order. A source has no definition when no plate gives one.
function sourcesOf(
	layers: readonly Rendered[],
	changes: SourceChanges = {},
): Map<string, SourceSpecification | undefined> {
	const definitions = new Map<string, SourceSpecification | undefined>();

	for (const { gl, source } of layers) {
		const name = sourceOf(gl);

		if (name === undefined) {
			continue;
		}

		const known = definitions.get(name);

		if (known !== undefined && source !== undefined && !same(known, source)) {
			throw new Error(
				`Two plates give different definitions of the source "${name}".`,
			);
		}

		definitions.set(name, known ?? source);
	}

	for (const name of Object.keys(changes)) {
		if (!definitions.has(name)) {
			throw new Error(
				`No layer uses the source "${name}", so its change has no effect.`,
			);
		}
	}

	return definitions;
}

function complete(
	name: string,
	definition: SourceSpecification | undefined,
	change: Partial<SourceSpecification> | undefined,
	hint: string,
): SourceSpecification {
	const result: Readonly<Record<string, unknown>> = {
		...definition,
		...change,
	};

	if (typeof result.type !== 'string') {
		throw new Error(`The source "${name}" has no definition. ${hint}`);
	}

	// A change keeps the values of the definition. With a `type`, it is a whole source.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return result as unknown as SourceSpecification;
}

const same = (a: SourceSpecification, b: SourceSpecification): boolean =>
	a === b || JSON.stringify(a) === JSON.stringify(b);
