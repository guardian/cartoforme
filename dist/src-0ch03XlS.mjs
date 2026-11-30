const genericMethods = Object.keys({
	value: true,
	is: true,
	isNot: true,
	has: true,
	hasNot: true,
	drop: true,
	geometry: true,
	and: true,
	or: true,
	map: true,
	clear: true
});
function filterOf(value, vocabulary) {
	return make(clausesOf(value), vocabulary);
}
function make(clauses, vocabulary) {
	const next = (c) => make(c, vocabulary);
	const value = () => {
		const [first, ...rest] = clauses;
		if (first === void 0 || rest.length === 0) return first;
		return ["all", ...clauses];
	};
	const self = Object.assign({
		get value() {
			return value();
		},
		is: (key, ...values) => next(setKey(clauses, key, oneOf(key, values))),
		isNot: (key, ...values) => {
			const [first, ...more] = values;
			const clause = more.length === 0 ? [
				"!=",
				["get", key],
				first
			] : ["!", oneOf(key, values)];
			return next(setKey(clauses, key, clause));
		},
		has: (key) => next(setKey(clauses, key, ["has", key])),
		hasNot: (key) => next(setKey(clauses, key, ["!", ["has", key]])),
		drop: (...keys) => {
			let kept = clauses;
			for (const key of keys) {
				if (!kept.some((clause) => tests(clause, key))) throw new Error(`The filter has no clause that tests only "${key}". To change a clause that tests more than one property, use \`map\` or \`clear\`.`);
				kept = kept.filter((clause) => !tests(clause, key));
			}
			return next(kept);
		},
		geometry: (...types) => {
			const [type, ...more] = types;
			const clause = more.length === 0 ? [
				"==",
				["geometry-type"],
				type
			] : [
				"in",
				["geometry-type"],
				["literal", types]
			];
			return next(setGeometry(clauses, clause));
		},
		and: (filter) => next([...clauses, ...clausesOf(filter)]),
		or: (filter) => {
			const current = value();
			if (current === void 0) return next(clausesOf(filter));
			return next([[
				"any",
				current,
				filter
			]]);
		},
		map: (fn) => next(clausesOf(fn(value()))),
		clear: () => next([])
	}, Object.fromEntries(Object.entries(vocabulary).map(([name, method]) => [name, (...args) => next(clausesOf(method(...args)(self).value))])));
	return self;
}
function clausesOf(filter) {
	if (filter === void 0) return [];
	if (Array.isArray(filter) && filter[0] === "all") return filter.slice(1);
	return [filter];
}
function oneOf(key, values) {
	const [value, ...more] = values;
	if (value !== void 0 && more.length === 0) return [
		"==",
		["get", key],
		value
	];
	return [
		"in",
		["get", key],
		["literal", values]
	];
}
function setKey(clauses, key, clause) {
	const compound = clauses.find((c) => readsOf(c).keys.has(key) && !tests(c, key));
	if (compound !== void 0) throw new Error(`The clause ${JSON.stringify(compound)} tests "${key}" and other values, so it cannot change. Use \`map\` or \`clear\`.`);
	return place(clauses, (c) => tests(c, key), clause);
}
function setGeometry(clauses, clause) {
	const compound = clauses.find((c) => readsOf(c).geometry && !isGeometry(c));
	if (compound !== void 0) throw new Error(`The clause ${JSON.stringify(compound)} tests the geometry type and other values, so it cannot change. Use \`map\` or \`clear\`.`);
	return place(clauses, isGeometry, clause);
}
function place(clauses, match, clause) {
	const index = clauses.findIndex(match);
	const kept = clauses.filter((c) => !match(c));
	const at = index === -1 ? kept.length : index;
	return [
		...kept.slice(0, at),
		clause,
		...kept.slice(at)
	];
}
function readsOf(clause) {
	const reads = {
		keys: /* @__PURE__ */ new Set(),
		geometry: false
	};
	const visit = (value) => {
		if (!Array.isArray(value)) return;
		const [operator, ...args] = value;
		if (operator === "literal") return;
		if ((operator === "get" || operator === "has") && args.length === 1 && typeof args[0] === "string") {
			reads.keys.add(args[0]);
			return;
		}
		if (operator === "geometry-type") {
			reads.geometry = true;
			return;
		}
		args.forEach(visit);
	};
	visit(clause);
	return reads;
}
function tests(clause, key) {
	const { keys, geometry } = readsOf(clause);
	return !geometry && keys.size === 1 && keys.has(key);
}
function isGeometry(clause) {
	const { keys, geometry } = readsOf(clause);
	return geometry && keys.size === 0;
}
// ../core/src/plate/source.ts
const vocabularyKey = Symbol("vocabulary");
function source(name, definition, layers) {
	if (layers === void 0) return {
		source: name,
		definition,
		[vocabularyKey]: {}
	};
	const entries = Object.entries(layers).map(([layer, vocabulary]) => {
		const clash = Object.keys(vocabulary).find((method) => genericMethods.includes(method));
		if (clash !== void 0) throw new Error(`The filter method "${clash}" of "${layer}" has the name of a generic filter method.`);
		return [layer, {
			source: name,
			"source-layer": layer,
			definition,
			[vocabularyKey]: vocabulary
		}];
	});
	return Object.fromEntries(entries);
}
const vocabularyOf = (layer) => layer[vocabularyKey];
// ../core/src/renderable.ts
const drawKey = Symbol("draw");
const isDrawable = (item) => drawKey in item;
function drawOf(item, theme) {
	if (isDrawable(item)) return item[drawKey](theme);
	return item.render(theme).map((gl) => ({
		gl,
		name: void 0,
		path: "",
		theme
	}));
}
const pathKey = "cartoform:path";
const nameKey = "cartoform:name";
/**
* The GL of a layer, with its path and its name in `metadata`.
*/
function stamp({ gl, name, path }) {
	const marks = {};
	if (path !== "") marks[pathKey] = path;
	if (name !== void 0) marks[nameKey] = name;
	if (Object.keys(marks).length === 0) return gl;
	const metadata = typeof gl.metadata === "object" && gl.metadata !== null ? gl.metadata : {};
	return {
		...gl,
		metadata: {
			...metadata,
			...marks
		}
	};
}
function unique(layers) {
	const ids = /* @__PURE__ */ new Set();
	for (const { gl } of layers) {
		if (ids.has(gl.id)) throw new Error(`More than one layer has the id "${gl.id}".`);
		ids.add(gl.id);
	}
	return layers;
}
// ../core/src/gl/layer.ts
/**
* Makes a raw layer: GL, or GL made from the theme of the render. `source` can be a
* `SourceLayer`, and `filter` can be a function of the filter of that source layer.
*/
function layer(gl) {
	const make = (theme) => {
		const { spec, definition } = resolve$1(typeof gl === "function" ? gl(theme) : gl);
		return {
			gl: compile({
				...spec,
				paint: spec.paint ?? {},
				layout: spec.layout ?? {}
			}),
			name: void 0,
			path: "",
			theme,
			source: definition
		};
	};
	return {
		render: (theme) => [make(theme).gl],
		[drawKey]: (theme) => [make(theme)]
	};
}
function resolve$1(input) {
	const { source, filter, ...rest } = input;
	const spec = { ...rest };
	let definition;
	let vocabulary = {};
	if (typeof source === "object") {
		spec.source = source.source;
		if (source["source-layer"] !== void 0) spec["source-layer"] = source["source-layer"];
		definition = source.definition;
		vocabulary = vocabularyOf(source);
	} else if (source !== void 0) spec.source = source;
	if (typeof filter === "function") spec.filter = filter(filterOf(void 0, vocabulary)).value;
	else if (filter !== void 0) spec.filter = filter;
	return {
		spec,
		definition
	};
}
const order = [
	"id",
	"type",
	"source",
	"source-layer",
	"filter",
	"minzoom",
	"maxzoom"
];
function compile(gl) {
	const { type, paint, layout, metadata, ...rest } = gl;
	const result = {};
	for (const key of order) if (rest[key] !== void 0) result[key] = rest[key];
	result.type = type;
	for (const [key, value] of Object.entries(rest)) if (!order.includes(key)) result[key] = value;
	if (Object.keys(layout).length > 0) result.layout = layout;
	if (Object.keys(paint).length > 0) result.paint = paint;
	if (metadata !== void 0) result.metadata = metadata;
	return result;
}
// ../core/src/design/look.ts
const withOp = (state, op) => ({
	...state,
	ops: [...state.ops, op]
});
// ../core/src/design/stack.ts
/**
* One layer while it is made. Each change puts its GL on top, in order.
*/
var Stack = class {
	name;
	theme;
	kind;
	result = {};
	paint = {};
	layout = {};
	constructor(name, theme) {
		this.name = name;
		this.theme = theme;
	}
	get type() {
		if (this.kind === void 0) throw new Error(`The layer "${this.name ?? ""}" has no \`type\`. Give it in the first GL of the layer.`);
		return this.kind;
	}
	get gl() {
		return {
			...this.result,
			type: this.type,
			paint: { ...this.paint },
			layout: { ...this.layout }
		};
	}
	view() {
		return {
			name: this.name,
			type: this.type,
			theme: this.theme,
			gl: this.gl
		};
	}
	apply(change) {
		if (change === void 0 || change === false) return;
		if (typeof change === "function") {
			this.apply(change(this.view()));
			return;
		}
		if (isChangeList(change)) {
			for (const item of change) this.apply(item);
			return;
		}
		this.merge(change);
	}
	merge(gl) {
		const { type, paint = {}, layout = {}, ...rest } = gl;
		if (type !== void 0 && this.kind !== void 0 && type !== this.kind) throw new Error(`A change cannot make the "${this.kind}" layer "${this.name ?? ""}" a "${type}" layer.`);
		this.kind = type ?? this.kind;
		setAll(this.result, rest);
		setAll(this.paint, paint);
		setAll(this.layout, layout);
	}
};
const isChangeList = (change) => Array.isArray(change);
function setAll(target, values) {
	for (const [key, value] of Object.entries(values)) if (value === void 0) delete target[key];
	else target[key] = value;
}
// ../core/src/plate/plate.ts
/**
* A design with data: the look of a map feature, and the data that it draws.
*/
var Plate = class Plate {
	#bound;
	#vocabulary;
	constructor(bound, vocabulary) {
		this.#bound = bound;
		this.#vocabulary = vocabulary;
	}
	/**
	* Changes the look of each layer. To change only some layers, test `layer` in the function.
	*/
	redesign(fn) {
		return new Plate(withOp(this.#bound, { redesign: fn }), this.#vocabulary);
	}
	/**
	* The GL id, or the prefix of the GL ids of a plate with named layers.
	*/
	id(id) {
		return new Plate({
			...this.#bound,
			id
		}, this.#vocabulary);
	}
	source(layer, sourceLayer) {
		return bindSource(this.#bound, layer, sourceLayer);
	}
	/**
	* Changes which features the plate draws. The filter of each layer, if it has one, applies after this filter.
	*/
	filter(edit) {
		const filter = typeof edit === "function" ? edit(filterOf(this.#bound.filter, this.#vocabulary)).value : edit;
		return new Plate({
			...this.#bound,
			filter
		}, this.#vocabulary);
	}
	/**
	* Keeps only these layers.
	*/
	pick(...names) {
		return new Plate(withOp(this.#bound, { pick: names }), this.#vocabulary);
	}
	/**
	* Makes the GL layers in a theme. The plate must have an `id`.
	*/
	render(theme) {
		return draw$1(this.#bound, theme).map(stamp);
	}
	[drawKey](theme) {
		return draw$1(this.#bound, theme);
	}
};
const isRedesignable = (item) => "redesign" in item;
function bindSource(look, layer, sourceLayer) {
	if (typeof layer === "string") {
		const data = {
			source: layer,
			"source-layer": sourceLayer
		};
		return new Plate({
			...look,
			data,
			filter: void 0
		}, {});
	}
	const data = {
		source: layer.source,
		"source-layer": layer["source-layer"],
		definition: layer.definition
	};
	return new Plate({
		...look,
		data,
		filter: void 0
	}, vocabularyOf(layer));
}
function draw$1(bound, theme) {
	const { id, tools } = bound;
	if (id === void 0) throw new Error("A plate has no `id`. Give it with `id`.");
	const redesign = (stack, fn) => {
		const layer = {
			name: stack.name,
			get type() {
				return stack.type;
			}
		};
		stack.apply(fn({
			layer,
			tools,
			theme
		}));
	};
	let stacks = bound.layers.map(([name, fn]) => {
		const stack = new Stack(name, theme);
		redesign(stack, fn);
		return stack;
	});
	for (const op of bound.ops) if ("pick" in op) stacks = stacks.filter((stack) => stack.name !== void 0 && op.pick.includes(stack.name));
	else for (const stack of stacks) redesign(stack, op.redesign);
	return stacks.map((stack) => ({
		gl: compile(bind(stack.gl, stack.name, id, bound)),
		name: stack.name,
		path: "",
		theme,
		source: bound.data.definition
	}));
}
function bind(gl, name, id, bound) {
	const layerFilter = gl.filter;
	const plateFilter = bound.filter;
	const filter = layerFilter !== void 0 && plateFilter !== void 0 ? [
		"all",
		plateFilter,
		layerFilter
	] : layerFilter ?? plateFilter;
	return {
		...gl,
		id: name === void 0 ? id : `${id}-${name}`,
		source: bound.data.source,
		"source-layer": bound.data["source-layer"],
		filter
	};
}
// ../core/src/group.ts
const stateKey = Symbol("state");
/**
* A nestable collection of plates, raw layers and other groups.
*/
var Group = class Group {
	[stateKey];
	constructor(state) {
		this[stateKey] = state;
	}
	/**
	* Replaces the child at `path` with what `fn` returns. The paths of the group do not change.
	*/
	edit(path, fn) {
		return new Group(edit(this[stateKey], path, segments(path), fn));
	}
	/**
	* Adds children before or after the child at a path. New children go into the same group as that child.
	*/
	insert(at, children) {
		return new Group(insert(this[stateKey], at, children));
	}
	/**
	* Keeps only the children at these paths. The groups around them stay, with their themes and `finish` functions.
	*/
	pick(...paths) {
		return new Group(pick(this[stateKey], paths));
	}
	/**
	* Removes the children at these paths.
	*/
	omit(...paths) {
		return new Group(omit(this[stateKey], paths));
	}
	/**
	* Changes the look of each plate in the group, at any depth.
	*/
	redesign(fn) {
		const { children } = this[stateKey];
		return this.#with({ children: children.map(([k, c]) => [k, redesigned(c, fn)]) });
	}
	/**
	* Changes the theme for the children. The changes apply after the changes of the groups around it.
	*/
	theme(changes) {
		return this.#with({ themes: [...this[stateKey].themes, changes] });
	}
	/**
	* Adds a function that changes the rendered layers. It runs after the `finish` functions that the group has.
	*/
	finish(fn) {
		return this.#with({ finishes: [...this[stateKey].finishes, fn] });
	}
	/**
	* Makes the GL layers in a theme. Each id must be unique.
	*/
	render(theme) {
		return unique(draw(this[stateKey], theme)).map(stamp);
	}
	[drawKey](theme) {
		return draw(this[stateKey], theme);
	}
	#with(changes) {
		return new Group({
			...this[stateKey],
			...changes
		});
	}
};
const isGroup = (item) => item instanceof Group;
/**
* Makes a group. A group renders with the theme of the outermost group.
*/
function group(children, options = {}) {
	for (const key of Object.keys(children)) if (key.includes(".")) throw new Error(`The name "${key}" of a child of a group has a ".".`);
	return new Group({
		children: Object.entries(children),
		themes: options.theme === void 0 ? [] : [options.theme],
		finishes: options.finish === void 0 ? [] : [options.finish]
	});
}
function draw(state, theme) {
	const own = state.themes.reduce((t, changes) => t.extend(changes), theme);
	const layers = state.children.flatMap(([key, child]) => drawOf(child, own).map((layer) => ({
		...layer,
		path: layer.path === "" ? key : `${key}.${layer.path}`
	})));
	return state.finishes.reduce((result, finish) => finish(result, own), layers);
}
const redesigned = (child, fn) => isRedesignable(child) ? child.redesign(fn) : child;
const segments = (path) => path.split(".");
function childAt(state, path, key) {
	const entry = state.children.find(([k]) => k === key);
	if (entry === void 0) throw new Error(`The group has no child at "${path}".`);
	return entry[1];
}
function groupAt(state, path, key) {
	const child = childAt(state, path, key);
	if (!isGroup(child)) throw new Error(`The child "${key}" in "${path}" is not a group.`);
	return child[stateKey];
}
function within(state, path, [key = "", ...rest], fn) {
	if (rest.length === 0) return fn(state, key);
	const inner = within(groupAt(state, path, key), path, rest, fn);
	return {
		...state,
		children: state.children.map(([k, c]) => [k, k === key ? new Group(inner) : c])
	};
}
function edit(state, path, keys, fn) {
	return within(state, path, keys, (parent, key) => {
		const child = childAt(parent, path, key);
		return {
			...parent,
			children: parent.children.map(([k, c]) => [k, k === key ? fn(child) : c])
		};
	});
}
function insert(state, at, children) {
	const path = "before" in at ? at.before : at.after;
	return within(state, path, segments(path), (parent, key) => {
		childAt(parent, path, key);
		const added = Object.entries(children);
		for (const [name] of added) {
			if (name.includes(".")) throw new Error(`The name "${name}" of a child of a group has a ".".`);
			if (parent.children.some(([k]) => k === name)) throw new Error(`The group already has a child "${name}".`);
		}
		const index = parent.children.findIndex(([k]) => k === key);
		const start = "before" in at ? index : index + 1;
		return {
			...parent,
			children: [
				...parent.children.slice(0, start),
				...added,
				...parent.children.slice(start)
			]
		};
	});
}
function check(state, paths) {
	for (const path of paths) within(state, path, segments(path), (parent, key) => {
		childAt(parent, path, key);
		return parent;
	});
}
function under(paths, key) {
	if (paths.includes(key)) return [];
	const inner = paths.filter((p) => p.startsWith(`${key}.`)).map((p) => p.slice(key.length + 1));
	return inner.length === 0 ? void 0 : inner;
}
function pick(state, paths) {
	check(state, paths);
	const select = (s, ps) => ({
		...s,
		children: s.children.flatMap(([key, child]) => {
			const inner = under(ps, key);
			if (inner === void 0) return [];
			if (inner.length === 0 || !isGroup(child)) return [[key, child]];
			return [[key, new Group(select(child[stateKey], inner))]];
		})
	});
	return select(state, paths);
}
function omit(state, paths) {
	check(state, paths);
	const remove = (s, ps) => ({
		...s,
		children: s.children.flatMap(([key, child]) => {
			const inner = under(ps, key);
			if (inner === void 0) return [[key, child]];
			if (inner.length === 0) return [];
			if (!isGroup(child)) return [[key, child]];
			return [[key, new Group(remove(child[stateKey], inner))]];
		})
	});
	return remove(state, paths);
}
// ../core/src/design/design.ts
/**
* The look of a map feature, with no data. A design draws nothing. `source` makes it a plate.
*/
var Design = class Design {
	#look;
	constructor(look) {
		this.#look = look;
	}
	/**
	* Changes the look of each layer. To change only some layers, test `layer` in the function.
	*/
	redesign(fn) {
		return new Design(withOp(this.#look, { redesign: fn }));
	}
	/**
	* The GL id, or the prefix of the GL ids of a design with named layers.
	*/
	id(id) {
		return new Design({
			...this.#look,
			id
		});
	}
	source(layer, sourceLayer) {
		return bindSource(this.#look, layer, sourceLayer);
	}
	/**
	* Keeps only these layers.
	*/
	pick(...names) {
		return new Design(withOp(this.#look, { pick: names }));
	}
};
function design(tools, layers) {
	return new Design({
		tools,
		layers: typeof layers === "function" ? [[void 0, layers]] : Object.entries(layers),
		ops: []
	});
}
// ../core/src/theme.ts
/**
* A colour role takes a palette key, a palette key with an opacity in percent after a slash
* (`'gray.450/62.5'`), or a `#`, `rgb` or `hsl` colour. The theme checks palette keys when it is made.
*/
const isRawColor = (value) => value.startsWith("#") || value.startsWith("rgb") || value.startsWith("hsl");
/**
* The tokens of a map. Make the root theme first. Make each other theme with `extend`, so that it has the same tokens.
*/
var Theme = class Theme {
	/**
	* The values that made this theme.
	*/
	spec;
	options;
	resources;
	/**
	* The colour of a role, as a hex or `rgba()` string.
	*/
	color;
	/**
	* The font and the letter spacing of a face.
	*/
	face;
	/**
	* A text size in px.
	*/
	size;
	constructor(spec) {
		this.spec = spec;
		this.options = spec.options;
		this.resources = spec.resources ?? {};
		const colors = /* @__PURE__ */ new Map();
		for (const [role, input] of Object.entries(spec.colors)) colors.set(role, resolve(input, spec.palette, role));
		const faces = spec.faces;
		const sizes = spec.sizes;
		this.color = (key) => {
			const color = colors.get(key);
			if (color === void 0) throw new Error(`The theme has no colour "${key}".`);
			return color;
		};
		this.face = (key) => {
			const [family = "", weight = "regular"] = key.split(".");
			const face = faces[family];
			const font = face?.weights[weight];
			if (face === void 0 || font === void 0) throw new Error(`The theme has no face "${key}".`);
			return {
				font,
				letterSpacing: face.letterSpacing
			};
		};
		this.size = (key) => {
			const size = sizes[key];
			if (size === void 0) throw new Error(`The theme has no size "${key}".`);
			return size;
		};
	}
	/**
	* A new theme with some values changed. A colour can use a palette key that the same changes add.
	*/
	extend(changes) {
		return new Theme(merge(this.spec, changes));
	}
};
/**
* Makes the root theme. It must give a value to each token.
*/
const theme = (spec) => new Theme(spec);
/**
* The theme of a render that is given none. It has no tokens, so a layer that asks for one fails.
*/
const bareTheme = new Theme({
	palette: {},
	colors: {},
	faces: {},
	sizes: {},
	options: {}
});
function merge(spec, changes) {
	const faces = { ...spec.faces };
	for (const [family, change] of Object.entries(changes.faces ?? {})) {
		const face = faces[family];
		if (face !== void 0 && change !== void 0) {
			const weights = {};
			for (const [weight, font] of Object.entries(change.weights ?? {})) if (font !== void 0) weights[weight] = font;
			faces[family] = {
				letterSpacing: change.letterSpacing ?? face.letterSpacing,
				weights: {
					...face.weights,
					...weights
				}
			};
		}
	}
	return {
		palette: {
			...spec.palette,
			...changes.palette
		},
		colors: {
			...spec.colors,
			...changes.colors
		},
		faces,
		sizes: {
			...spec.sizes,
			...changes.sizes
		},
		options: {
			...spec.options,
			...changes.options
		},
		resources: {
			glyphs: changes.resources?.glyphs ?? spec.resources?.glyphs,
			sprites: {
				...spec.resources?.sprites,
				...changes.resources?.sprites
			}
		}
	};
}
function resolve(input, palette, role) {
	if (isRawColor(input)) return input;
	const [key = "", percent] = input.split("/");
	const hex = palette[key];
	if (hex === void 0) throw new Error(`The colour "${role}" uses "${key}", which is not in the palette.`);
	if (percent === void 0) return hex;
	const [r, g, b] = [
		1,
		3,
		5
	].map((i) => parseInt(hex.slice(i, i + 2), 16));
	return `rgba(${r}, ${g}, ${b}, ${Number(percent) / 100})`;
}
// ../core/src/printers/maplibre.ts
function style(item, themeOrOptions, more = {}) {
	const [theme, options] = themeOrOptions instanceof Theme ? [themeOrOptions, more] : [bareTheme, themeOrOptions ?? {}];
	const { sources: changes, glyphs, sprite, ...document } = options;
	const layers = drawn(item, theme);
	const sources = {};
	for (const [name, definition] of sourcesOf(layers, changes)) sources[name] = complete(name, definition, changes?.[name], "Give it in `sources`.");
	const glyphsUrl = glyphs ?? glyphsOf(layers);
	const spriteValue = sprite ?? spriteOf(layers);
	return {
		version: 8,
		...document,
		...glyphsUrl === void 0 ? {} : { glyphs: glyphsUrl },
		...spriteValue === void 0 ? {} : { sprite: spriteValue },
		sources,
		layers: layers.map(stamp)
	};
}
function mount(map, item, themeOrOptions, more = {}) {
	const [theme, options] = themeOrOptions instanceof Theme ? [themeOrOptions, more] : [bareTheme, themeOrOptions ?? {}];
	const { before, sources: changes } = options;
	const layers = drawn(item, theme);
	const gls = layers.map(stamp);
	if (before !== void 0 && map.getLayer(before) === void 0) throw new Error(`The map has no layer "${before}" to go before.`);
	for (const gl of gls) if (map.getLayer(gl.id) !== void 0) throw new Error(`The map already has a layer "${gl.id}". To find the layers of a style document, use \`maplibre.layers\`.`);
	const sources = [];
	for (const [name, definition] of sourcesOf(layers, changes)) {
		const change = changes?.[name];
		if (map.getSource(name) === void 0) sources.push([name, complete(name, definition, change, "Give it in `sources`, or add it to the map.")]);
		else if (change !== void 0) throw new Error(`The map already has the source "${name}", so its change has no effect. Change it with the API of the map.`);
	}
	const glyphs = glyphsOf(layers);
	const previous = map.getGlyphs() ?? "";
	if (glyphs !== void 0 && previous !== "" && previous !== glyphs) throw new Error(`The map has the glyphs URL "${previous}", but the layers need "${glyphs}". A map has one glyphs URL. To use the URL of the layers, call \`map.setGlyphs\` before the mount.`);
	const current = map.getSprite();
	const sprites = [];
	for (const [id, url] of spritesOf(layers)) {
		const known = current.find((sprite) => sprite.id === id);
		if (known === void 0) sprites.push([id, url]);
		else if (known.url !== url) throw new Error(`The map has the sprite "${id}" with the URL "${known.url}", but the layers need "${url}".`);
	}
	for (const [name, definition] of sources) map.addSource(name, definition);
	if (glyphs !== void 0 && previous === "") map.setGlyphs(glyphs);
	for (const [id, url] of sprites) map.addSprite(id, url);
	for (const gl of gls) map.addLayer(gl, before);
	let removed = false;
	return {
		layers: (path, name) => layers.filter((layer) => matches(layer.path, layer.name, path, name)).map(({ gl }) => gl.id),
		remove: () => {
			if (removed) return;
			removed = true;
			for (const gl of gls) if (map.getLayer(gl.id) !== void 0) map.removeLayer(gl.id);
			for (const [id] of sprites) map.removeSprite(id);
			for (const [name] of sources) map.removeSource(name);
		}
	};
}
/**
* The ids of the layers of a map at `path`, and at each path in it. It reads the paths in the
* `metadata` of the layers, so it also finds the layers of a style document.
*/
function layers(map, path, name) {
	return (map.getStyle()?.layers ?? []).filter((gl) => {
		const marks = marksOf(gl);
		return marks !== void 0 && matches(marks.path, marks.name, path, name);
	}).map((gl) => gl.id);
}
/**
* The MapLibre printer. It makes a style document, or adds layers to a map.
*/
const maplibre = {
	style,
	mount,
	layers
};
const drawn = (item, theme) => unique(drawOf(item, theme));
function matches(path, name, wantPath, wantName) {
	return (wantPath === void 0 || wantPath === "" || path === wantPath || path.startsWith(`${wantPath}.`)) && (wantName === void 0 || name === wantName);
}
function marksOf(gl) {
	const { metadata } = gl;
	if (typeof metadata !== "object" || metadata === null) return;
	const path = Reflect.get(metadata, pathKey);
	const name = Reflect.get(metadata, nameKey);
	if (typeof path !== "string" && typeof name !== "string") return;
	return {
		path: typeof path === "string" ? path : "",
		name: typeof name === "string" ? name : void 0
	};
}
const sourceOf = (gl) => "source" in gl ? gl.source : void 0;
const hasText = (gl) => gl.type === "symbol" && gl.layout?.["text-field"] !== void 0;
const imageKeys = [
	"icon-image",
	"background-pattern",
	"fill-pattern",
	"fill-extrusion-pattern",
	"line-pattern"
];
const hasIcons = (gl) => [...Object.keys(gl.layout ?? {}), ...Object.keys(gl.paint ?? {})].some((key) => imageKeys.includes(key));
function glyphsOf(layers) {
	let glyphs;
	for (const { gl, theme } of layers) {
		if (!hasText(gl)) continue;
		const url = theme.resources.glyphs;
		if (url === void 0) throw new Error(`The layer "${gl.id}" has text, but its theme has no glyphs URL. Give it in \`resources.glyphs\`.`);
		if (glyphs !== void 0 && glyphs !== url) throw new Error(`The layers use two glyphs URLs, "${glyphs}" and "${url}". A map has one glyphs URL.`);
		glyphs = url;
	}
	return glyphs;
}
function spritesOf(layers) {
	const sprites = /* @__PURE__ */ new Map();
	for (const { gl, theme } of layers) {
		if (!hasIcons(gl)) continue;
		const entries = Object.entries(theme.resources.sprites ?? {});
		if (entries.length === 0) throw new Error(`The layer "${gl.id}" has icons, but its theme has no sprites. Give them in \`resources.sprites\`.`);
		for (const [id, url] of entries) {
			const known = sprites.get(id);
			if (known !== void 0 && known !== url) throw new Error(`The layers use two URLs for the sprite "${id}", "${known}" and "${url}".`);
			sprites.set(id, url);
		}
	}
	return sprites;
}
function spriteOf(layers) {
	const sprites = [...spritesOf(layers)].map(([id, url]) => ({
		id,
		url
	}));
	return sprites.length === 0 ? void 0 : sprites;
}
function sourcesOf(layers, changes = {}) {
	const definitions = /* @__PURE__ */ new Map();
	for (const { gl, source } of layers) {
		const name = sourceOf(gl);
		if (name === void 0) continue;
		const known = definitions.get(name);
		if (known !== void 0 && source !== void 0 && !same(known, source)) throw new Error(`Two plates give different definitions of the source "${name}".`);
		definitions.set(name, known ?? source);
	}
	for (const name of Object.keys(changes)) if (!definitions.has(name)) throw new Error(`No layer uses the source "${name}", so its change has no effect.`);
	return definitions;
}
function complete(name, definition, change, hint) {
	const result = {
		...definition,
		...change
	};
	if (typeof result.type !== "string") throw new Error(`The source "${name}" has no definition. ${hint}`);
	return result;
}
const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
export { group as a, design as i, isRawColor as n, layer as o, theme as r, source as s, maplibre as t };
