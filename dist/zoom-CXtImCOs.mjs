// ../core/src/design/tool.ts
/**
* Makes a tool: a group of methods that designs can use. Each method gets its arguments, then is called
* one time for each layer that it can change. It returns `methods` as they are.
*/
function tool(methods) {
	return methods;
}
// ../core/src/gl/expressions.ts
const expressionNames = /* @__PURE__ */ new Set([
	"let",
	"var",
	"literal",
	"semiliteral",
	"array",
	"at",
	"in",
	"index-of",
	"slice",
	"case",
	"match",
	"coalesce",
	"step",
	"interpolate",
	"interpolate-hcl",
	"interpolate-lab",
	"ln2",
	"pi",
	"e",
	"typeof",
	"string",
	"number",
	"boolean",
	"object",
	"collator",
	"format",
	"image",
	"global-state",
	"number-format",
	"to-string",
	"to-number",
	"to-boolean",
	"to-rgba",
	"to-color",
	"rgb",
	"rgba",
	"get",
	"has",
	"length",
	"properties",
	"feature-state",
	"geometry-type",
	"id",
	"zoom",
	"heatmap-density",
	"elevation",
	"line-progress",
	"accumulated",
	"+",
	"*",
	"-",
	"/",
	"%",
	"^",
	"sqrt",
	"log10",
	"ln",
	"log2",
	"sin",
	"cos",
	"tan",
	"asin",
	"acos",
	"atan",
	"min",
	"max",
	"round",
	"abs",
	"ceil",
	"floor",
	"distance",
	"==",
	"!=",
	">",
	"<",
	">=",
	"<=",
	"all",
	"any",
	"!",
	"within",
	"is-supported-script",
	"upcase",
	"downcase",
	"concat",
	"resolved-locale",
	"split",
	"join"
]);
const isExpression = (value) => Array.isArray(value) && typeof value[0] === "string" && expressionNames.has(value[0]);
// ../core/src/gl/zoom.ts
/**
* A GL expression that changes with zoom. Below the first stop, the value is the value of the first
* stop. By default, numbers interpolate linearly and other values step.
*/
function zoom(stops, curve) {
	const entries = Object.entries(stops).map(([z, value]) => [Number(z), value]).sort(([a], [b]) => a - b);
	const [first] = entries;
	if (first === void 0) throw new Error("A zoom value must have at least one stop.");
	if (entries.length === 1) return first[1];
	const pairs = entries.map(([z, value]) => [z, literal(value)]);
	const numbers = entries.every(([, value]) => typeof value === "number");
	const resolved = curve ?? (numbers ? "linear" : "step");
	if (resolved === "step") return [
		"step",
		["zoom"],
		literal(first[1]),
		...pairs.slice(1).flat()
	];
	return [
		"interpolate",
		resolved === "linear" ? ["linear"] : ["exponential", resolved],
		["zoom"],
		...pairs.flat()
	];
}
function mapOutputs(value, fn) {
	if (!Array.isArray(value) || !isExpression(value)) return fn(value);
	if (value[0] === "literal") return fn(value[1]);
	const positions = outputs(value);
	if (positions === void 0) return fn(value);
	return value.map((item, i) => positions(i) ? literal(mapOutputs(item, fn)) : item);
}
function outputs(expression) {
	const last = expression.length - 1;
	switch (expression[0]) {
		case "step": return (i) => i >= 2 && i % 2 === 0;
		case "interpolate":
		case "interpolate-hcl":
		case "interpolate-lab": return (i) => i >= 4 && i % 2 === 0;
		case "match": return (i) => i >= 3 && i % 2 === 1 || i === last;
		case "case": return (i) => i >= 2 && i % 2 === 0 || i === last;
		case "coalesce": return (i) => i >= 1;
		default: return;
	}
}
const literal = (value) => Array.isArray(value) && !isExpression(value) ? ["literal", value] : value;
export { zoom as n, tool as r, mapOutputs as t };
