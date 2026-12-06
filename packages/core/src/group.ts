import type { LayerSpecification } from '@maplibre/maplibre-gl-style-spec';
import type { RedesignEdit } from './design/design';
import type { AnyEdit } from './design/look';
import { isPlate, isRedesignable, plateKey, type Plate } from './plate/plate';
import {
	drawKey,
	drawOf,
	stamp,
	unique,
	type Renderable,
	type Rendered,
} from './renderable';
import type { Theme, ThemeChanges } from './theme';

const childrenKey: unique symbol = Symbol('children');
const stateKey: unique symbol = Symbol('state');

/**
 * The children of a group, by name. The order of the keys is the order in which they draw.
 */
export type Children = Readonly<Record<string, Renderable>>;

/**
 * Changes the rendered layers of a group. It runs after the edits, and sees only the layers of its group.
 */
export type Finish = (layers: Rendered[], theme: Theme) => Rendered[];

export interface GroupOptions {
	/**
	 * Changes to the theme of the render, for the children of the group.
	 */
	readonly theme?: ThemeChanges;

	readonly finish?: Finish;
}

/**
 * The paths of the children of a group at every depth: `'labels.places.town'`. A group has its own path.
 */
type Paths<T> = {
	[K in keyof T & string]: T[K] extends Group<infer U>
		? K | `${K}.${Paths<U>}`
		: K;
}[keyof T & string];

/**
 * The child at a path.
 */
type Get<T, P extends string> = P extends `${infer H}.${infer R}`
	? T[H & keyof T] extends Group<infer U>
		? Get<U, R>
		: never
	: T[P & keyof T];

// The children that are not groups, at every depth.
type Plates<T> = {
	[K in keyof T]: T[K] extends Group<infer U> ? Plates<U> : T[K];
}[keyof T];

type ToolsOf<R> = R extends Plate<infer M, infer _L, infer _V> ? M : never;
type NamesOf<R> = R extends Plate<infer _M, infer L, infer _V> ? L : never;

// Each tool of any plate. A tool that only some plates have can be `undefined`.
type GroupTools<U> = {
	readonly [K in U extends unknown ? keyof U : never]?: U extends Record<
		K,
		infer V
	>
		? V
		: never;
};

/**
 * A position next to a child of a group. New children go into the same group as that child.
 */
export type Position<P extends string> = { before: P } | { after: P };

export interface ForkOptions<P extends string> {
	/**
	 * Where the copy goes. By default, it goes last in the group of the plate, so it's shown on top of the group's features.
	 */
	readonly at?: Position<P>;

	/**
	 * If a filter is added to the forked plate, add a negated version of that filter
	 * to the original plate so the targeted feature isn't rendered by both.
	 */
	readonly exclusive?: boolean;
}

/**
 * A nestable collection of plates, raw layers and other groups.
 */
export class Group<T> implements Renderable {
	// The type carries the children. There is no value at run time.
	declare readonly [childrenKey]?: T;
	readonly [stateKey]: State;

	constructor(state: State) {
		this[stateKey] = state;
	}

	/**
	 * Replaces the child at `path` with what `fn` returns. The paths of the group do not change.
	 */
	edit<P extends Paths<T>>(
		path: P,
		fn: (child: Get<T, P>) => Renderable,
	): Group<T> {
		return new Group(edit(this[stateKey], path, segments(path), fn));
	}

	/**
	 * Adds children before or after the child at a path. New children go into the same group as that child.
	 */
	insert(at: Position<Paths<T>>, children: Children): Group<T> {
		return new Group(insert(this[stateKey], at, children));
	}

	/**
	 * Adds a copy of the plate at `path`, changed by `fn`, to the group of the plate.
	 *
	 * `name` is the name of the copy in the group.
	 *
	 * The resolved id of the copy is the id of the plate, then `-`, then `name`
	 * in kebab case.
	 */
	fork<P extends Paths<T>>(
		path: P,
		name: string,
		fn: (plate: Get<T, P>) => Renderable,
		options: ForkOptions<Paths<T>> = {},
	): Group<T> {
		return new Group(fork(this[stateKey], path, name, fn, options));
	}

	/**
	 * Keeps only the children at these paths. The groups around them stay, with their themes and `finish` functions.
	 */
	pick(...paths: [Paths<T>, ...Paths<T>[]]): Group<T> {
		return new Group(pick(this[stateKey], paths));
	}

	/**
	 * Removes the children at these paths.
	 */
	omit(...paths: [Paths<T>, ...Paths<T>[]]): Group<T> {
		return new Group(omit(this[stateKey], paths));
	}

	/**
	 * Changes the look of each plate in the group, at any depth.
	 */
	redesign(
		fn: RedesignEdit<GroupTools<ToolsOf<Plates<T>>>, NamesOf<Plates<T>>>,
	): Group<T> {
		const { children } = this[stateKey];
		return this.#with({
			children: children.map(([k, c]) => [k, redesigned(c, fn)]),
		});
	}

	/**
	 * Changes the theme for the children. The changes apply after the changes of the groups around it.
	 */
	theme(changes: ThemeChanges): Group<T> {
		return this.#with({ themes: [...this[stateKey].themes, changes] });
	}

	/**
	 * Adds a function that changes the rendered layers. It runs after the `finish` functions that the group has.
	 */
	finish(fn: Finish): Group<T> {
		return this.#with({ finishes: [...this[stateKey].finishes, fn] });
	}

	/**
	 * Makes the GL layers in a theme. Each id must be unique.
	 */
	render(theme: Theme): LayerSpecification[] {
		return unique(draw(this[stateKey], theme)).map(stamp);
	}

	[drawKey](theme: Theme): Rendered[] {
		return draw(this[stateKey], theme);
	}

	#with(changes: Partial<State>): Group<T> {
		return new Group({ ...this[stateKey], ...changes });
	}
}

type Entry = readonly [string, Renderable];

interface State {
	readonly children: readonly Entry[];
	readonly themes: readonly ThemeChanges[];
	readonly finishes: readonly Finish[];
}

const isGroup = (item: Renderable): item is Group<Children> =>
	item instanceof Group;

/**
 * Makes a group. A group renders with the theme of the outermost group.
 */
export function group<C extends Children>(
	children: C,
	options: GroupOptions = {},
): Group<C> {
	for (const key of Object.keys(children)) {
		if (key.includes('.')) {
			throw new Error(`The name "${key}" of a child of a group has a ".".`);
		}
	}

	return new Group({
		children: Object.entries(children),
		themes: options.theme === undefined ? [] : [options.theme],
		finishes: options.finish === undefined ? [] : [options.finish],
	});
}

function draw(state: State, theme: Theme): Rendered[] {
	const own = state.themes.reduce((t, changes) => t.extend(changes), theme);

	const layers = state.children.flatMap(([key, child]) =>
		drawOf(child, own).map((layer) => ({
			...layer,
			path: layer.path === '' ? key : `${key}.${layer.path}`,
		})),
	);

	return state.finishes.reduce((result, finish) => finish(result, own), layers);
}

const redesigned = (child: Renderable, fn: AnyEdit): Renderable =>
	isRedesignable(child) ? child.redesign(fn) : child;

const segments = (path: string) => path.split('.');

function find(state: State, path: string): Renderable {
	const keys = segments(path);
	const last = keys.pop() ?? '';
	const parent = keys.reduce((s, key) => groupAt(s, path, key), state);
	return childAt(parent, path, last);
}

function childAt(state: State, path: string, key: string): Renderable {
	const entry = state.children.find(([k]) => k === key);

	if (entry === undefined) {
		throw new Error(`The group has no child at "${path}".`);
	}

	return entry[1];
}

function groupAt(state: State, path: string, key: string): State {
	const child = childAt(state, path, key);

	if (!isGroup(child)) {
		throw new Error(`The child "${key}" in "${path}" is not a group.`);
	}

	return child[stateKey];
}

// Applies `fn` to the group that holds the last segment, and keeps the groups around it.
function within(
	state: State,
	path: string,
	[key = '', ...rest]: string[],
	fn: (parent: State, key: string) => State,
): State {
	if (rest.length === 0) {
		return fn(state, key);
	}

	const inner = within(groupAt(state, path, key), path, rest, fn);

	return {
		...state,
		children: state.children.map(([k, c]) => [
			k,
			k === key ? new Group(inner) : c,
		]),
	};
}

// `C` is the type of the child at the path. Only the type system knows it.
function edit<C>(
	state: State,
	path: string,
	keys: string[],
	fn: (child: C) => Renderable,
): State {
	return within(state, path, keys, (parent, key) => {
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		const child = childAt(parent, path, key) as C;

		return {
			...parent,
			children: parent.children.map(([k, c]) => [k, k === key ? fn(child) : c]),
		};
	});
}

function checkNames(parent: State, added: readonly Entry[]): void {
	for (const [name] of added) {
		if (name.includes('.')) {
			throw new Error(`The name "${name}" of a child of a group has a ".".`);
		}
		if (parent.children.some(([k]) => k === name)) {
			throw new Error(`The group already has a child "${name}".`);
		}
	}
}

function insert(state: State, at: Position<string>, children: Children): State {
	const path = 'before' in at ? at.before : at.after;

	return within(state, path, segments(path), (parent, key) => {
		childAt(parent, path, key);

		const added = Object.entries(children);
		checkNames(parent, added);

		const index = parent.children.findIndex(([k]) => k === key);
		const start = 'before' in at ? index : index + 1;

		return {
			...parent,
			children: [
				...parent.children.slice(0, start),
				...added,
				...parent.children.slice(start),
			],
		};
	});
}

const kebab = (name: string) =>
	name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

// `C` is the type of the plate at the path. Only the type system knows it.
function fork<C>(
	state: State,
	path: string,
	name: string,
	fn: (plate: C) => Renderable,
	{ at, exclusive = false }: ForkOptions<string>,
): State {
	const original = find(state, path);

	if (!isPlate(original)) {
		throw new Error(`The child at "${path}" is not a plate.`);
	}

	const { id } = original[plateKey]();
	const named =
		id === undefined ? original : original.id(`${id}-${kebab(name)}`);
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	const copy = fn(named as C);

	let result = state;

	if (exclusive) {
		const filter = isPlate(copy) ? copy[plateKey]().filter : undefined;

		if (filter === undefined) {
			throw new Error(
				`An exclusive fork of "${path}" must give a plate with a filter.`,
			);
		}

		if (
			JSON.stringify(filter) === JSON.stringify(original[plateKey]().filter)
		) {
			throw new Error(`An exclusive fork of "${path}" must change the filter.`);
		}

		result = edit(
			result,
			path,
			segments(path),
			(plate: Plate<unknown, string>) =>
				plate.filter((f) => f.and(['!', filter])),
		);
	}

	if (at !== undefined) {
		return insert(result, at, { [name]: copy });
	}

	return within(result, path, segments(path), (parent) => {
		checkNames(parent, [[name, copy]]);
		return { ...parent, children: [...parent.children, [name, copy]] };
	});
}

// Each path must name a child. A typo must not give an empty group.
function check(state: State, paths: readonly string[]): void {
	for (const path of paths) {
		within(state, path, segments(path), (parent, key) => {
			childAt(parent, path, key);
			return parent;
		});
	}
}

// The paths that go into the child `key`. `[]` means the whole child.
function under(paths: readonly string[], key: string): string[] | undefined {
	if (paths.includes(key)) {
		return [];
	}

	const inner = paths
		.filter((p) => p.startsWith(`${key}.`))
		.map((p) => p.slice(key.length + 1));

	return inner.length === 0 ? undefined : inner;
}

function pick(state: State, paths: readonly string[]): State {
	check(state, paths);

	const select = (s: State, ps: readonly string[]): State => ({
		...s,
		children: s.children.flatMap(([key, child]): Entry[] => {
			const inner = under(ps, key);

			if (inner === undefined) {
				return [];
			}

			if (inner.length === 0 || !isGroup(child)) {
				return [[key, child]];
			}

			return [[key, new Group(select(child[stateKey], inner))]];
		}),
	});

	return select(state, paths);
}

function omit(state: State, paths: readonly string[]): State {
	check(state, paths);

	const remove = (s: State, ps: readonly string[]): State => ({
		...s,
		children: s.children.flatMap(([key, child]): Entry[] => {
			const inner = under(ps, key);
			if (inner === undefined) {
				return [[key, child]];
			}
			if (inner.length === 0) {
				return [];
			}
			if (!isGroup(child)) {
				return [[key, child]];
			}
			return [[key, new Group(remove(child[stateKey], inner))]];
		}),
	});

	return remove(state, paths);
}
