import type {
	ExpressionSpecification,
	InterpolationSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { isExpression } from './expressions';

/**
 * `'step'`, `'linear'`, or the base of an exponential curve.
 */
export type Curve = 'step' | 'linear' | number;

/**
 * A GL value: a constant, or any GL expression.
 */
export type Value<T> = T | ExpressionSpecification;

// Only the expressions that `zoom` makes. With all of `ExpressionSpecification`, each call in a
// paint or layout property is slow to check.
type Ramp = Extract<
	ExpressionSpecification,
	readonly ['step' | 'interpolate', ...unknown[]]
>;

/**
 * A GL expression that changes with zoom. Below the first stop, the value is the value of the first
 * stop. By default, the value steps.
 */
export function zoom<T>(stops: Record<number, T>, curve?: Curve): T | Ramp {
	// Object keys such as `5.5` are not in numeric order.
	const entries = Object.entries(stops)
		.map(([z, value]): [number, T] => [Number(z), value])
		.sort(([a], [b]) => a - b);

	const [first] = entries;

	if (first === undefined) {
		throw new Error('A zoom value must have at least one stop.');
	}
	if (entries.length === 1) {
		return first[1];
	}

	const pairs = entries.map(([z, value]) => [z, literal(value)]);
	const resolved = curve ?? 'step';

	if (resolved === 'step') {
		// Below the first stop, `step` gives its first output. So the zoom of the first stop is not used.
		return ['step', ['zoom'], literal(first[1]), ...pairs.slice(1).flat()];
	}

	const interpolation: InterpolationSpecification =
		resolved === 'linear' ? ['linear'] : ['exponential', resolved];

	return ['interpolate', interpolation, ['zoom'], ...pairs.flat()];
}

// Checking nested GL against `ExpressionSpecification` is very slow, so this tuple stands in for an expression.
type Output = string | number | ExpressionSpecification;
type Expr = readonly [string, ...unknown[]];

// The expressions with outputs. When `fn` gets a whole expression, it can give back any
// expression, but the type says only these: the whole union makes each call slow to check.
type WithOutputs = Extract<
	ExpressionSpecification,
	readonly [
		'step' | 'interpolate' | 'match' | 'case' | 'coalesce',
		...unknown[],
	]
>;

/**
 * What `mapOutputs` gives: a constant, or an expression with outputs.
 */
// A named type, so that a declaration file can refer to it. Written out in full, it never ends.
export type Mapped<T> = T | WithOutputs;

/**
 * Calls `fn` on each output of `value`, and puts the result in its place. The outputs are: a
 * constant, and each output of a GL `step`, `interpolate`, `match`, `case` or `coalesce`, at any
 * depth. Each other GL expression is one output, and `fn` gets it.
 */
export function mapOutputs<V, U>(
	value: V,
	fn: (output: Exclude<V, ExpressionSpecification> | Expr) => U | Expr,
): Mapped<Exclude<U, Expr>>;
export function mapOutputs(
	value: unknown,
	fn: (output: unknown) => unknown,
): unknown {
	if (!Array.isArray(value) || !isExpression(value)) {
		return fn(value);
	}

	if (value[0] === 'literal') {
		return fn(value[1]);
	}

	const positions = outputs(value);

	if (positions === undefined) {
		return fn(value);
	}

	return value.map((item: unknown, i) =>
		positions(i) ? literal(mapOutputs(item, fn)) : item,
	);
}

// Returns a test for the indexes of the outputs of an expression.
function outputs(
	expression: readonly unknown[],
): ((i: number) => boolean) | undefined {
	const last = expression.length - 1;

	switch (expression[0]) {
		case 'step':
			return (i) => i >= 2 && i % 2 === 0;
		case 'interpolate':
		case 'interpolate-hcl':
		case 'interpolate-lab':
			return (i) => i >= 4 && i % 2 === 0;
		case 'match':
			return (i) => (i >= 3 && i % 2 === 1) || i === last;
		case 'case':
			return (i) => (i >= 2 && i % 2 === 0) || i === last;
		case 'coalesce':
			return (i) => i >= 1;
		default:
			return undefined;
	}
}

// In an expression, an array value must be wrapped, or GL reads it as an expression.
const literal = (value: unknown): Output =>
	Array.isArray(value) && !isExpression(value)
		? ['literal', value]
		: // A stop value is a GL constant or a GL expression, but `T` cannot say so.
			// oxlint-disable-next-line typescript/no-unsafe-type-assertion
			(value as Output);
