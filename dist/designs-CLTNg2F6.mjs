import { i as design, n as isRawColor, o as layer } from "./src-0ch03XlS.mjs";
import { n as zoom, r as tool, t as mapOutputs } from "./zoom-CXtImCOs.mjs";
// src/tools/color.ts
/**
* Each colour role at an output becomes its colour in the theme.
*/
const colorOf = (theme, value) => mapOutputs(value, (v) => typeof v === "string" && !isRawColor(v) ? theme.color(v) : v);
// src/tools/fills.ts
const fills = tool({ 
/**
* A colour role, such as `'water.fill'`, or a colour.
*/
color: (value) => ({ type, theme }) => {
	if (type === "fill") return { paint: { "fill-color": colorOf(theme, value) } };
	if (type === "fill-extrusion") return { paint: { "fill-extrusion-color": colorOf(theme, value) } };
} });
// src/tools/label.ts
const haloWidths = {
	thin: 1,
	medium: 1.4,
	thick: 2
};
const label = tool({
	/**
	* The text of the label: a GL expression. By default, the `textField` option of the theme.
	*/
	text: (field) => () => ({ layout: { "text-field": field } }),
	/**
	* A family, then an optional weight: `'sans.bold'`. A GL expression gives a face key at each output.
	*/
	typeface: (face) => ({ theme }) => {
		const of = (output) => theme.face(faceKey(output));
		return { layout: {
			"text-font": mapOutputs(face, (f) => [of(f).font]),
			"text-letter-spacing": mapOutputs(face, (f) => of(f).letterSpacing)
		} };
	},
	/**
	* A size key such as `'lg'`, or px: a number, a `zoom()` ramp, or any GL expression.
	*/
	size: (size) => ({ theme }) => ({ layout: { "text-size": mapOutputs(size, (s) => typeof s === "string" ? theme.size(s) : s) } }),
	/**
	* A colour role, such as `'place.label.strong'`, or a colour.
	*/
	color: (value) => ({ theme }) => ({ paint: { "text-color": colorOf(theme, value) } }),
	/**
	* The outline around the text, in the `halo` colour. `thin` 1px, `medium` 1.4px, `thick` 2px.
	*/
	halo: (width = "medium") => ({ theme }) => ({ paint: {
		"text-halo-color": theme.color("halo"),
		"text-halo-width": haloWidths[width],
		"text-halo-blur": 1
	} }),
	/**
	* Removes the outline around the text.
	*/
	hideHalo: () => () => ({ paint: { "text-halo-width": 0 } })
});
function faceKey(output) {
	if (typeof output !== "string") throw new Error("Each output of a face must be a face key, such as \"sans.bold\".");
	return output;
}
// src/tools/lines.ts
const lines = tool({
	/**
	* A colour role, such as `'rail.line'`, or a colour.
	*/
	color: (value) => ({ type, theme }) => type === "line" ? { paint: { "line-color": colorOf(theme, value) } } : void 0,
	/**
	* The shape of the corners and the ends of the line.
	*/
	joins: (style) => ({ type }) => {
		if (type !== "line") return;
		if (style === "round") return { layout: {
			"line-cap": "round",
			"line-join": "round"
		} };
		return { layout: {
			"line-cap": "butt",
			"line-join": "miter"
		} };
	}
});
// src/tools/markers.ts
const markers = tool({
	/**
	* The name of an icon in the sprite, or `null` for no icon. Without an icon, the text is centred.
	*/
	icon: (icon) => ({ gl }) => marker(icon, sizeOf(gl)),
	/**
	* Removes the icon. The text moves to the centre.
	*/
	hide: () => ({ gl }) => marker(null, sizeOf(gl)),
	/**
	* The size of the icon, as a multiple of its size in the sprite. The text moves to match.
	*/
	size: (size) => ({ gl }) => marker(iconOf(gl), size)
});
function marker(icon, size) {
	const has = (output) => output !== null;
	return { layout: {
		"icon-image": mapOutputs(icon, (i) => i ?? ""),
		"icon-size": size,
		"text-anchor": mapOutputs(icon, (i) => has(i) ? "left" : "center"),
		"text-offset": mapOutputs(icon, (i) => has(i) ? [size, size * .4] : [0, 0])
	} };
}
function sizeOf(gl) {
	const size = gl.layout["icon-size"] ?? .5;
	if (typeof size !== "number") throw new Error("The marker methods need an `icon-size` that is a number.");
	return size;
}
const iconOf = (gl) => mapOutputs(gl.layout["icon-image"] ?? "", (i) => i === "" ? null : i);
// src/tools/outline.ts
const outline = tool({
	/**
	* Hides the line around the area. The layer stays in the style.
	*/
	hide: () => ({ name }) => name === "outline" ? { layout: { visibility: "none" } } : void 0,
	/**
	* The width of the line around the area, in px.
	*/
	width: (width) => ({ name }) => name === "outline" ? { paint: { "line-width": width } } : void 0
});
// src/tools/roads.ts
const roads = tool({ 
/**
* The width of the road in px. The casing is wider by `extra` px, or by the default amount.
*/
width: (width, extra) => ({ name }) => ({ paint: { "line-width": name === "casing" ? wider(width, extra) : width } }) });
const wider = (width, extra) => mapOutputs(width, (w) => {
	if (typeof w === "number") return w + (extra ?? 3.2 * w / (w + 6.4));
	return extra === void 0 ? [
		"+",
		w,
		[
			"/",
			[
				"*",
				3.2,
				w
			],
			[
				"+",
				w,
				6.4
			]
		]
	] : [
		"+",
		w,
		extra
	];
});
// src/tools/tunnels.ts
const tunnels = tool({ 
/**
* The width of the tunnel in px. The casing is a dashed line on each side of it.
*/
width: (width) => ({ name }) => {
	if (name !== "casing") return { paint: { "line-width": width } };
	return { paint: {
		"line-width": side(width),
		"line-gap-width": width
	} };
} });
const side = (width) => mapOutputs(width, (w) => {
	if (typeof w === "number") return Math.max(.35, 3 * w / (w + 10));
	return [
		"max",
		.35,
		[
			"/",
			[
				"*",
				3,
				w
			],
			[
				"+",
				w,
				10
			]
		]
	];
});
// src/tools/visibility.ts
const visibility = tool({
	/**
	* A number, a `zoom()` ramp, or any GL expression. When a ramp is 0 at one end, the layer also
	* gets the `minzoom` or `maxzoom` where it starts to show, if it has none. When the theme option
	* `fade` is `false`, a ramp becomes its highest value.
	*/
	opacity: (value) => ({ type, gl, theme }) => ({
		...zoomRange(value, gl),
		paint: each(type, () => theme.options.fade ? value : peak(value))
	}),
	/**
	* Multiplies the opacity, whatever its form.
	*/
	dim: (factor) => ({ type, gl }) => ({ paint: each(type, (key) => scale(gl.paint[key] ?? 1, factor)) })
});
const each = (type, fn) => Object.fromEntries(opacityKeys[type].map((key) => [key, fn(key)]));
const opacityKeys = {
	fill: ["fill-opacity"],
	line: ["line-opacity"],
	symbol: ["icon-opacity", "text-opacity"],
	circle: ["circle-opacity", "circle-stroke-opacity"],
	heatmap: ["heatmap-opacity"],
	"fill-extrusion": ["fill-extrusion-opacity"],
	raster: ["raster-opacity"],
	hillshade: [],
	"color-relief": ["color-relief-opacity"],
	background: ["background-opacity"]
};
const scale = (value, factor) => mapOutputs(value, (v) => typeof v === "number" ? v * factor : [
	"*",
	factor,
	v
]);
function peak(value) {
	const values = rampOf(value)?.stops.map(([, v]) => v) ?? [];
	const numbers = values.filter((v) => typeof v === "number");
	if (values.length === 0 || numbers.length !== values.length) return value;
	return Math.max(...numbers);
}
function zoomRange(value, gl) {
	const ramp = rampOf(value);
	const stops = ramp?.stops ?? [];
	const zero = stops.map(([, v]) => v === 0);
	const first = zero.indexOf(false);
	if (stops.length < 2 || first === -1) return {};
	const last = zero.lastIndexOf(false);
	const leading = ramp?.step === true ? stops[first] : stops[first - 1];
	const trailing = stops[last + 1];
	return {
		...first === 0 || leading === void 0 || gl.minzoom !== void 0 ? {} : { minzoom: leading[0] },
		...trailing === void 0 || gl.maxzoom !== void 0 ? {} : { maxzoom: trailing[0] }
	};
}
function rampOf(value) {
	if (!Array.isArray(value)) return;
	const [operator, ...rest] = value;
	if (operator === "step" && isZoom(rest[0])) {
		const [, base, ...pairs] = rest;
		return {
			stops: [[0, base], ...pairsOf(pairs)],
			step: true
		};
	}
	if (operator === "interpolate" && isZoom(rest[1])) return {
		stops: pairsOf(rest.slice(2)),
		step: false
	};
}
const isZoom = (input) => Array.isArray(input) && input[0] === "zoom";
function pairsOf(flat) {
	const pairs = [];
	for (let i = 0; i < flat.length; i += 2) pairs.push([Number(flat[i]), flat[i + 1]]);
	return pairs;
}
// src/designs/boundary.ts
const boundaryState = design({
	visibility,
	lines
}, ({ tools, theme }) => [
	{
		type: "line",
		paint: {
			"line-color": theme.color("boundary.state.line"),
			"line-width": 1,
			"line-dasharray": zoom({
				0: [4, 3],
				12: [6, 4]
			})
		}
	},
	tools.lines.joins("round"),
	tools.visibility.opacity(zoom({
		2: 0,
		4: .625
	})),
	{ maxzoom: 8 }
]);
const country$1 = design({
	visibility,
	lines
}, ({ tools, theme }) => [{
	type: "line",
	paint: {
		"line-color": theme.color("boundary.country.line"),
		"line-width": zoom({
			0: .5,
			5: .75,
			10: 2
		}),
		"line-blur": zoom({
			0: 1,
			9: 1.5
		}, "step")
	}
}, tools.lines.joins("round")]);
const boundaryCountry = country$1;
const boundaryDisputed = country$1.redesign(() => ({ paint: { "line-dasharray": zoom({
	0: [4, 4],
	12: [6, 6]
}, "step") } }));
// src/designs/labels.ts
const placeLabel = ({ color, options }) => ({
	type: "symbol",
	layout: {
		"text-field": options.textField,
		"text-justify": "center",
		"text-max-width": 8,
		"symbol-spacing": 250
	},
	paint: { "text-color": color("place.label") }
});
const lineLabel = ({ color, options }, role) => ({
	type: "symbol",
	layout: {
		"text-field": options.textField,
		"text-justify": "center",
		"symbol-placement": "line-center",
		"symbol-spacing": 1e3,
		"text-letter-spacing": .15
	},
	paint: { "text-color": color(role) }
});
const labelRoadOther = design({
	visibility,
	label
}, ({ tools, theme }) => [
	lineLabel(theme, "place.label"),
	tools.label.typeface("sans"),
	tools.label.size("sm"),
	tools.label.halo("thick"),
	{
		minzoom: 15,
		layout: {
			"text-offset": [0, .1],
			"text-letter-spacing": .15
		}
	}
]);
const labelRoadMotorway = design({
	visibility,
	label
}, ({ tools, theme }) => [
	lineLabel(theme, "place.label"),
	tools.label.typeface("sans"),
	tools.label.size("sm"),
	tools.label.halo("thick"),
	{
		minzoom: 13,
		layout: { "text-letter-spacing": .15 }
	}
]);
const labelWaterLineMinor = design({
	visibility,
	label
}, ({ tools, theme }) => [
	lineLabel(theme, "water.label"),
	tools.label.typeface("sans"),
	tools.label.size("sm"),
	tools.label.halo("thick"),
	{ layout: { "text-letter-spacing": .15 } },
	tools.visibility.opacity(zoom({
		10: .25,
		13: 1
	})),
	{ minzoom: 10 }
]);
const labelWaterLineMajor = design({
	visibility,
	label
}, ({ tools, theme }) => [
	lineLabel(theme, "water.label"),
	tools.label.typeface("sans"),
	tools.label.size("sm"),
	tools.label.halo("thick"),
	{
		minzoom: 5,
		maxzoom: 14,
		layout: { "text-letter-spacing": .15 }
	}
]);
const labelWaterPoint = design({
	visibility,
	label
}, ({ tools, theme }) => [
	{
		type: "symbol",
		layout: {
			"text-field": theme.options.textField,
			"text-rotation-alignment": "map"
		},
		paint: { "text-color": theme.color("water.label") }
	},
	tools.label.typeface("sans.italic"),
	tools.label.size("sm"),
	tools.label.halo("thick"),
	{ layout: { "text-letter-spacing": .1 } },
	tools.visibility.opacity(zoom({
		2: .5,
		4: .75
	})),
	{ minzoom: 2 }
]);
design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.typeface("sans"),
	tools.label.size("sm"),
	tools.label.halo("thick"),
	{
		minzoom: 15,
		layout: {
			"symbol-placement": "point",
			"text-letter-spacing": .1
		}
	}
]);
const labelPlaceOther = design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans",
		15: "sans.bold"
	}, "step")),
	tools.label.size(zoom({
		0: "sm",
		15: "md"
	}, "step")),
	{ minzoom: 14 }
]);
const labelPlaceSuburb = design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans",
		14: "sans.bold",
		15: "headline.bold"
	}, "step")),
	tools.label.size(zoom({
		0: "sm",
		14: "md",
		15: "lg"
	}, "step")),
	tools.visibility.opacity(zoom({
		12: .5,
		13: 1
	})),
	{ minzoom: 12 }
]);
const labelPlaceVillage = design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans",
		14: "sans.bold"
	}, "step")),
	tools.label.size(zoom({
		0: "sm",
		14: "md"
	}, "step")),
	tools.visibility.opacity(zoom({
		12: .5,
		14: 1
	})),
	{ minzoom: 12 }
]);
const labelPlaceTown = design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans",
		13: "sans.bold",
		14: "headline.bold"
	}, "step")),
	tools.label.size(zoom({
		0: "sm",
		13: "md",
		14: "lg"
	}, "step")),
	tools.visibility.opacity(zoom({
		10: .5,
		11: 1
	})),
	{ minzoom: 10 }
]);
const labelPlaceCityMinor = design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans",
		11: "sans.bold",
		13: "headline.bold"
	}, "step")),
	tools.label.size(zoom({
		0: "sm",
		12: "md",
		13: "lg"
	}, "step")),
	tools.visibility.opacity(zoom({
		6: .5,
		7: 1
	})),
	{
		minzoom: 6,
		maxzoom: 14
	}
]);
const labelPlaceCityMajor = design({
	visibility,
	label,
	markers
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans",
		7: "sans.bold",
		12: "headline.bold"
	}, "step")),
	tools.label.size(zoom({
		0: "sm",
		9: "md",
		12: "lg"
	}, "step")),
	tools.markers.icon(zoom({
		0: "guardian:circle-12",
		9: null
	}, "step")),
	tools.visibility.opacity(zoom({
		4: .5,
		5: 1
	})),
	{
		minzoom: 4,
		maxzoom: 13
	}
]);
const labelPlaceCapital = design({
	visibility,
	label,
	markers
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans.bold",
		12: "headline.bold"
	}, "step")),
	tools.label.size(zoom({
		4: "sm",
		8: "md",
		12: "lg"
	}, "linear")),
	tools.markers.icon(zoom({
		0: "guardian:square-12",
		12: null
	}, "step")),
	tools.markers.size(.625),
	tools.visibility.opacity(zoom({
		4: .5,
		5: 1
	})),
	{
		minzoom: 4,
		maxzoom: 13
	}
]);
const labelPlaceState = design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface("egyptian"),
	tools.label.size(zoom({
		0: "sm",
		6: 13
	}, "step")),
	{ layout: { "text-letter-spacing": .12 } },
	tools.visibility.opacity(zoom({
		5: .5,
		7: 1,
		8: 0
	})),
	{
		minzoom: 5,
		maxzoom: 13
	}
]);
design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	tools.label.halo("thick"),
	tools.label.typeface("sans"),
	tools.label.size(zoom({
		0: "sm",
		2: "sm",
		4: "md"
	}, 1.4)),
	tools.visibility.opacity(zoom({
		2: .5,
		4: 1,
		8: 1,
		10: 0
	}))
]);
const country = (base) => design({
	visibility,
	label
}, ({ tools, theme }) => [
	placeLabel(theme),
	{ layout: { "symbol-z-order": "auto" } },
	tools.label.halo("thick"),
	tools.label.typeface(zoom({
		0: "sans",
		3: "egyptian",
		6: "headline.bold"
	}, "step")),
	tools.label.size(zoom({
		0: "sm",
		4: 13,
		6: "md",
		7: "lg"
	}, base)),
	tools.visibility.opacity(zoom({
		8: 1,
		9: 0
	}))
]);
const labelPlaceCountryMinor = country(1.6);
const labelPlaceCountryMajor = country(1.2).redesign(() => ({ layout: { "text-allow-overlap": true } }));
// src/designs/land.ts
const clear$1 = "rgba(0, 0, 0, 0)";
const background = layer(({ color }) => ({
	id: "background",
	type: "background",
	paint: { "background-color": color("land.fill") }
}));
const landResidential = design({
	visibility,
	fills
}, ({ tools, theme }) => [
	{
		type: "fill",
		paint: { "fill-color": theme.color("landuse.residential.fill") }
	},
	tools.visibility.opacity(zoom({
		5: .25,
		6: 1,
		9: 1,
		11: 0
	})),
	{ minzoom: 5 }
]);
const landIce = design({
	visibility,
	fills
}, ({ tools, theme }) => [{
	type: "fill",
	paint: {
		"fill-color": theme.color("ice.fill"),
		"fill-outline-color": clear$1
	}
}, tools.visibility.opacity(zoom({
	0: .9,
	3.99: .75,
	4: .65,
	6.99: .4325,
	7: .5625,
	7.99: .5,
	8: .375,
	8.99: .375,
	9: .5
}))]);
const vegetation = (role) => design({
	visibility,
	fills
}, ({ tools, theme }) => [
	{
		type: "fill",
		paint: { "fill-color": theme.color(role) }
	},
	tools.visibility.opacity(zoom({
		5: .2,
		14: 1
	}, 1.2)),
	{ minzoom: 5 }
]);
const landGrass = vegetation("grass.fill");
const landWood = vegetation("wood.fill");
vegetation("park.fill");
const landPedestrian = design({ fills }, ({ theme }) => ({
	type: "fill",
	paint: {
		"fill-color": theme.color("pedestrian.fill"),
		"fill-outline-color": theme.color("pedestrian.stroke")
	}
}));
const terrainCap = design({
	visibility,
	fills
}, ({ tools, theme }) => [{
	type: "fill",
	maxzoom: 12,
	paint: {
		"fill-color": theme.color("mountain.cap.fill"),
		"fill-outline-color": clear$1
	}
}, tools.visibility.opacity(zoom({
	3: .0041,
	3.5: .25,
	6: .25,
	11.9: .0041
}, .3))]);
const terrainShade = design({
	visibility,
	fills
}, ({ tools, theme }) => [{
	type: "fill",
	maxzoom: 12,
	paint: {
		"fill-color": theme.color("mountain.shade.fill"),
		"fill-outline-color": clear$1
	}
}, tools.visibility.opacity(zoom({
	3: .0041,
	3.5: .25,
	6: .18,
	11.5: .15,
	11.9: .03
}, .3))]);
const building = design({ fills }, ({ theme }) => ({
	type: "fill",
	minzoom: 14,
	paint: {
		"fill-color": theme.color("building.fill"),
		"fill-outline-color": theme.color("building.stroke"),
		"fill-antialias": true
	}
}));
const building3D = design({
	fills,
	visibility
}, ({ tools, theme }) => [{
	type: "fill-extrusion",
	minzoom: 14,
	paint: { "fill-extrusion-color": theme.color("building.extruded.fill") }
}, tools.visibility.opacity(.7)]);
// src/designs/transport.ts
const round = lines.joins("round");
const miter = lines.joins("miter");
const clear = "rgba(0, 0, 0, 0)";
const width = {
	path: zoom({
		13: .3,
		18: 3
	}, 1.6),
	minor: zoom({
		13: .6,
		18: 28
	}, 1.8),
	secondaryTertiary: zoom({
		10: .8,
		13: .8,
		18: 28
	}, 1.6),
	primary: zoom({
		4: .12,
		13: 1.4,
		18: 28
	}, 1.4),
	trunk: zoom({
		4: .2,
		13: 3,
		18: 30
	}, 1.2),
	motorway: zoom({
		4: .3,
		13: 4.8,
		18: 30
	}, 1.1),
	ramp: zoom({
		12: 1,
		13: 1.6,
		18: 16
	}, 1.1)
};
const majorCasing = ({ color }) => zoom({
	0: color("road.casing"),
	11: color("road.major.casing")
}, "step");
const strongFill = ({ color }, until) => zoom({
	0: color("road.fill"),
	10: color("road.major.fill"),
	[until]: color("road.fill")
}, "step");
const roadPath = design({
	visibility,
	lines,
	roads
}, ({ tools, theme }) => [
	{
		type: "line",
		minzoom: 14,
		paint: { "line-color": theme.color("path.fill") }
	},
	round,
	tools.roads.width(width.path),
	tools.visibility.opacity(zoom({
		15: .5,
		16: 1
	}))
]);
const roadMinor = design({
	visibility,
	lines,
	roads
}, {
	casing: ({ tools }) => [
		{
			type: "line",
			minzoom: 5,
			paint: { "line-color": clear }
		},
		round,
		tools.roads.width(width.minor)
	],
	fill: ({ tools, theme }) => [
		{
			type: "line",
			minzoom: 12,
			paint: {
				"line-color": theme.color("road.fill"),
				"line-translate-anchor": "map"
			}
		},
		round,
		tools.roads.width(width.minor),
		tools.visibility.opacity(zoom({
			12: .5,
			13: 1
		}))
	]
});
const roadService = roadMinor.pick("casing");
const majorRoad = (size, fill, fade) => {
	const [from, to, min] = fade;
	return design({
		visibility,
		lines,
		roads
	}, {
		casing: ({ tools, theme }) => [
			{
				type: "line",
				minzoom: 12,
				paint: { "line-color": majorCasing(theme) }
			},
			round,
			tools.roads.width(size)
		],
		fill: ({ tools, theme }) => [
			{
				type: "line",
				paint: { "line-color": fill(theme) }
			},
			round,
			tools.roads.width(size),
			tools.visibility.opacity(zoom({
				[from]: min,
				[to]: 1
			})),
			{ minzoom: from }
		]
	});
};
const roadSecondaryTertiary = majorRoad(width.secondaryTertiary, ({ color }) => color("road.fill"), [
	10,
	12,
	.5
]);
const roadPrimary = majorRoad(width.primary, ({ color }) => color("road.fill"), [
	8,
	11,
	.25
]);
const roadTrunk = majorRoad(width.trunk, ({ color }) => color("road.fill"), [
	7,
	10,
	.25
]);
const roadMotorway = majorRoad(width.motorway, (theme) => strongFill(theme, 12), [
	5,
	10,
	.25
]);
const roadMotorwayRamp = design({
	lines,
	roads
}, {
	casing: ({ tools, theme }) => [
		{
			type: "line",
			minzoom: 12,
			paint: { "line-color": majorCasing(theme) }
		},
		round,
		tools.roads.width(width.ramp)
	],
	fill: ({ tools, theme }) => [
		{
			type: "line",
			minzoom: 12,
			paint: { "line-color": strongFill(theme, 13) }
		},
		round,
		tools.roads.width(width.ramp)
	]
});
const tunnel = (size, fade, min) => {
	const [from, to] = fade;
	return design({
		visibility,
		lines,
		tunnels
	}, {
		fill: ({ tools, theme }) => [
			{
				type: "line",
				paint: { "line-color": theme.color("road.tunnel.fill") }
			},
			miter,
			tools.tunnels.width(size),
			tools.visibility.opacity(zoom({
				[from]: min.fill,
				[to]: .5
			})),
			{ minzoom: from }
		],
		casing: ({ tools, theme }) => [
			{
				type: "line",
				paint: {
					"line-color": theme.color("road.casing"),
					"line-dasharray": zoom({
						0: [3, 2],
						16: [5, 3]
					}, "step")
				}
			},
			miter,
			tools.tunnels.width(size),
			tools.visibility.opacity(zoom({
				[from]: min.casing,
				[to]: 1
			})),
			{ minzoom: from }
		]
	});
};
const tunnelMinor = tunnel(width.minor, [12, 13], {
	fill: .25,
	casing: .5
});
const tunnelMajor = tunnel(width.primary, [8, 10], {
	fill: .125,
	casing: .25
});
const tunnelMotorway = tunnel(width.motorway, [5, 10], {
	fill: .125,
	casing: .25
});
const railway = [visibility.opacity(zoom({
	13: .5,
	14: 1
})), { minzoom: 13 }];
const rail = design({
	visibility,
	lines
}, {
	dash: ({ tools, theme }) => [
		{
			type: "line",
			paint: {
				"line-color": theme.color("rail.line"),
				"line-width": zoom({
					0: 3,
					15: 4.5
				}, "step"),
				"line-dasharray": [.3, 4]
			}
		},
		tools.lines.joins("miter"),
		railway
	],
	line: ({ theme }) => [{
		type: "line",
		paint: {
			"line-color": theme.color("rail.line"),
			"line-width": zoom({
				0: .6,
				15: 1
			}, "step")
		}
	}, railway]
});
const bridgeWaterway = design({ lines }, {
	casing: ({ theme }) => [{
		type: "line",
		paint: {
			"line-color": theme.color("bridge.casing"),
			"line-width": zoom({
				4: .25,
				20: 40
			}, 1.55)
		}
	}, miter],
	fill: ({ theme }) => [{
		type: "line",
		paint: {
			"line-color": theme.color("water.fill"),
			"line-width": zoom({
				4: .25,
				20: 30
			}, 1.55)
		}
	}, round]
});
const aerowayArea = design({ visibility }, ({ tools, theme }) => [
	{
		type: "fill",
		paint: {
			"fill-color": theme.color("aeroway.fill"),
			"fill-outline-color": theme.color("aeroway.stroke")
		}
	},
	tools.visibility.opacity(zoom({
		9: .5,
		10: 1
	})),
	{ minzoom: 9 }
]);
const aerowayTaxiway = design({
	visibility,
	lines
}, ({ tools, theme }) => [
	{
		type: "line",
		paint: {
			"line-color": theme.color("road.fill"),
			"line-width": zoom({
				12: 1,
				17: 10
			}, 1.5)
		}
	},
	round,
	tools.visibility.opacity(zoom({
		12: .5,
		13: 1
	})),
	{ minzoom: 12 }
]);
const aerowayRunway = design({
	visibility,
	lines
}, ({ tools, theme }) => [
	{
		type: "line",
		paint: {
			"line-color": theme.color("road.fill"),
			"line-width": zoom({
				11: 4,
				17: 50
			}, 1.5)
		}
	},
	miter,
	tools.visibility.opacity(zoom({
		11: .5,
		12: 1
	})),
	{ minzoom: 11 }
]);
// src/designs/water.ts
const fill = ({ color }) => ({
	type: "fill",
	paint: {
		"fill-color": color("water.fill"),
		"fill-antialias": true
	}
});
const waterBody = design({
	visibility,
	fills,
	outline
}, {
	outline: ({ tools, theme }) => [
		{
			type: "line",
			paint: {
				"line-color": theme.color("water.stroke"),
				"line-width": zoom({
					0: 1,
					13: 2
				}, "step")
			}
		},
		tools.visibility.opacity(zoom({
			4: .5,
			10: 1
		})),
		{ minzoom: 4 }
	],
	fill: ({ theme }) => fill(theme)
});
const waterOcean = design({
	visibility,
	fills,
	outline
}, {
	outline: ({ theme }) => ({
		type: "line",
		paint: {
			"line-color": theme.color("water.stroke"),
			"line-width": 2
		}
	}),
	fill: ({ theme }) => fill(theme)
});
const waterWaterway = design({
	visibility,
	lines
}, ({ tools, theme }) => [
	{
		type: "line",
		paint: {
			"line-color": theme.color("water.stroke"),
			"line-width": 1
		}
	},
	tools.visibility.opacity(zoom({
		8: .5,
		10: 1
	})),
	{ minzoom: 8 }
]);
export { labelPlaceCapital as A, labelRoadMotorway as B, landGrass as C, landWood as D, landResidential as E, labelPlaceOther as F, boundaryCountry as G, labelWaterLineMajor as H, labelPlaceState as I, boundaryDisputed as K, labelPlaceSuburb as L, labelPlaceCityMinor as M, labelPlaceCountryMajor as N, terrainCap as O, labelPlaceCountryMinor as P, labelPlaceTown as R, building3D as S, landPedestrian as T, labelWaterLineMinor as U, labelRoadOther as V, labelWaterPoint as W, tunnelMajor as _, aerowayRunway as a, background as b, rail as c, roadMotorwayRamp as d, roadPath as f, roadTrunk as g, roadService as h, aerowayArea as i, labelPlaceCityMajor as j, terrainShade as k, roadMinor as l, roadSecondaryTertiary as m, waterOcean as n, aerowayTaxiway as o, roadPrimary as p, boundaryState as q, waterWaterway as r, bridgeWaterway as s, waterBody as t, roadMotorway as u, tunnelMinor as v, landIce as w, building as x, tunnelMotorway as y, labelPlaceVillage as z };
