import type {
	ExpressionFilterSpecification,
	ExpressionSpecification,
} from '@maplibre/maplibre-gl-style-spec';

type GL = ExpressionFilterSpecification;

export type FilterValue = string | number | boolean;

/**
 * The values of `['geometry-type']`. Multi geometries give the single type.
 */
export type GeometryType = 'Point' | 'LineString' | 'Polygon';

/**
 * The filter methods of a source layer, by name. Each method gets its arguments, then edits a filter.
 */
export interface Vocabulary {
	[name: string]: (...args: never[]) => (filter: Filter) => Filter;
}

/**
 * A filter, as a list of clauses. A clause is one part of a top-level `all`. A filter that is not an
 * `all` is one clause. A clause tests a property when it reads that property and no other.
 * Each method returns a new filter.
 */
export interface FilterMethods<V extends Vocabulary> {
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

export type Filter<V extends Vocabulary = {}> = FilterMethods<V> & {
	readonly [K in keyof V]: (...args: Parameters<V[K]>) => Filter<V>;
};

const generic: Record<keyof FilterMethods<{}>, true> = {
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
	clear: true,
};

export const genericMethods: readonly string[] = Object.keys(generic);

/**
 * A change to a filter. GL replaces the filter. A function gets the filter and returns a new one.
 */
export type FilterEdit<V extends Vocabulary = {}> =
	| GL
	| ((filter: Filter<V>) => Filter<V>);

export function filterOf<V extends Vocabulary>(
	value: GL | undefined,
	vocabulary: V,
): Filter<V> {
	return make(clausesOf(value), vocabulary);
}

function make<V extends Vocabulary>(
	clauses: readonly GL[],
	vocabulary: V,
): Filter<V> {
	const next = (c: readonly GL[]) => make(c, vocabulary);
	const value = (): GL | undefined => {
		const [first, ...rest] = clauses;
		if (first === undefined || rest.length === 0) {
			return first;
		}
		return ['all', ...clauses];
	};

	const methods: FilterMethods<V> = {
		get value() {
			return value();
		},
		is: (key, ...values) => next(setKey(clauses, key, oneOf(key, values))),
		isNot: (key, ...values) => {
			const [first, ...more] = values;
			const clause: ExpressionSpecification =
				more.length === 0
					? ['!=', ['get', key], first]
					: ['!', oneOf(key, values)];
			return next(setKey(clauses, key, clause));
		},
		has: (key) => next(setKey(clauses, key, ['has', key])),
		hasNot: (key) => next(setKey(clauses, key, ['!', ['has', key]])),
		drop: (...keys) => {
			let kept = clauses;
			for (const key of keys) {
				if (!kept.some((clause) => tests(clause, key))) {
					throw new Error(
						`The filter has no clause that tests only "${key}". To change a clause that tests more than one property, use \`map\` or \`clear\`.`,
					);
				}
				kept = kept.filter((clause) => !tests(clause, key));
			}
			return next(kept);
		},
		geometry: (...types) => {
			const [type, ...more] = types;
			const clause: ExpressionSpecification =
				more.length === 0
					? ['==', ['geometry-type'], type]
					: ['in', ['geometry-type'], ['literal', types]];
			return next(setGeometry(clauses, clause));
		},
		and: (filter) => next([...clauses, ...clausesOf(filter)]),
		or: (filter) => {
			const current = value();
			if (current === undefined) {
				return next(clausesOf(filter));
			}
			return next([['any', current, filter]]);
		},
		map: (fn) => next(clausesOf(fn(value()))),
		clear: () => next([]),
	};

	const self: Filter = Object.assign(
		methods,
		Object.fromEntries(
			Object.entries(vocabulary).map(([name, method]) => [
				name,
				(...args: never[]) => next(clausesOf(method(...args)(self).value)),
			]),
		),
	);
	// The vocabulary methods are added from `vocabulary`, but TypeScript cannot follow this.
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return self as unknown as Filter<V>;
}

function clausesOf(filter: GL | undefined): GL[] {
	if (filter === undefined) {
		return [];
	}
	if (Array.isArray(filter) && filter[0] === 'all') {
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		return filter.slice(1) as GL[];
	}
	return [filter];
}

function oneOf(
	key: string,
	values: readonly FilterValue[],
): ExpressionSpecification {
	const [value, ...more] = values;
	if (value !== undefined && more.length === 0) {
		return ['==', ['get', key], value];
	}
	return ['in', ['get', key], ['literal', values]];
}

// A clause that reads `key` and other values cannot change safely. A new clause next to it can hide all features.
function setKey(clauses: readonly GL[], key: string, clause: GL): GL[] {
	const compound = clauses.find(
		(c) => readsOf(c).keys.has(key) && !tests(c, key),
	);
	if (compound !== undefined) {
		throw new Error(
			`The clause ${JSON.stringify(compound)} tests "${key}" and other values, so it cannot change. Use \`map\` or \`clear\`.`,
		);
	}
	return place(clauses, (c) => tests(c, key), clause);
}

function setGeometry(clauses: readonly GL[], clause: GL): GL[] {
	const compound = clauses.find((c) => readsOf(c).geometry && !isGeometry(c));
	if (compound !== undefined) {
		throw new Error(
			`The clause ${JSON.stringify(compound)} tests the geometry type and other values, so it cannot change. Use \`map\` or \`clear\`.`,
		);
	}
	return place(clauses, isGeometry, clause);
}

// The new clause goes where the first old clause was, so the order of the filter stays the same.
function place(
	clauses: readonly GL[],
	match: (clause: GL) => boolean,
	clause: GL,
): GL[] {
	const index = clauses.findIndex(match);
	const kept = clauses.filter((c) => !match(c));
	const at = index === -1 ? kept.length : index;
	return [...kept.slice(0, at), clause, ...kept.slice(at)];
}

interface Reads {
	keys: Set<string>;
	geometry: boolean;
}

function readsOf(clause: unknown): Reads {
	const reads: Reads = { keys: new Set(), geometry: false };
	const visit = (value: unknown): void => {
		if (!Array.isArray(value)) {
			return;
		}
		const [operator, ...args] = value as unknown[];
		if (operator === 'literal') {
			return;
		}
		// With a second argument, `get` and `has` read an object, not the feature.
		if (
			(operator === 'get' || operator === 'has') &&
			args.length === 1 &&
			typeof args[0] === 'string'
		) {
			reads.keys.add(args[0]);
			return;
		}
		if (operator === 'geometry-type') {
			reads.geometry = true;
			return;
		}
		args.forEach(visit);
	};
	visit(clause);
	return reads;
}

function tests(clause: unknown, key: string): boolean {
	const { keys, geometry } = readsOf(clause);
	return !geometry && keys.size === 1 && keys.has(key);
}

function isGeometry(clause: unknown): boolean {
	const { keys, geometry } = readsOf(clause);
	return geometry && keys.size === 0;
}
