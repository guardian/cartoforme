import 'maplibre-gl/dist/maplibre-gl.css';
import { addProtocol, Map, setWorkerUrl, type PointLike } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { Protocol } from 'pmtiles';
import { addDebug, removeDebug } from './debug';
import { compare } from './diff';
import { inspectModes, tooltipOf, type InspectMode } from './inspect';
import { styles } from './styles';
import './proof.css';

// Vite bundles MapLibre in another folder, so MapLibre cannot find its worker next to it.
setWorkerUrl(workerUrl);
addProtocol('pmtiles', new Protocol().tile);

type View = 'single' | 'compare';
type Panel = 'a' | 'b' | 'single';
type Side = 'left' | 'right';

interface Camera {
	center: [number, number];
	zoom: number;
	bearing: number;
	pitch: number;
}

interface Hover {
	panel: Panel;
	point: { x: number; y: number };
}

const names = Object.keys(styles);
const params = new URL(location.href).searchParams;

const element = <T extends HTMLElement>(selector: string): T => {
	const found = document.querySelector<T>(selector);

	if (found === null) {
		throw new Error(`The page has no "${selector}".`);
	}

	return found;
};

const panelElement = (panel: Panel, selector: string) =>
	element(`[data-panel="${panel}"] ${selector}`);

function setParams(values: Record<string, string | null>): void {
	const url = new URL(location.href);

	for (const [key, value] of Object.entries(values)) {
		if (value === null) {
			url.searchParams.delete(key);
		} else {
			url.searchParams.set(key, value);
		}
	}

	history.replaceState(null, '', url);
}

const styleName = (name: string | null, fallback: string): string =>
	name !== null && names.includes(name) ? name : fallback;

const isInspectMode = (value: string | null): value is InspectMode =>
	inspectModes.some((mode) => mode === value);

const positive = (value: string | null): number | null => {
	const number = Number(value);
	return value !== null && value !== '' && number > 0 ? number : null;
};

const firstName = names[0] ?? '';
const inspect = params.get('inspect');

// By default, the Graphics basemap is next to the style that it was made from.
const state = {
	left: styleName(params.get('left'), styleName('graphics', firstName)),
	right: styleName(
		params.get('right'),
		styleName('graphics (original)', names[1] ?? firstName),
	),
	inspect: isInspectMode(inspect) ? inspect : 'data',
	diff: params.get('diff') !== '0',
	debug: params.get('debug') === '1',
	size: { w: positive(params.get('w')), h: positive(params.get('h')) },
	view: (params.get('view') === 'single' ? 'single' : 'compare') as View,
};

let camera: Camera = { center: [-0.1, 51.5], zoom: 10, bearing: 0, pitch: 0 };

if (params.has('lat')) {
	const lat = Number(params.get('lat'));
	const lng = Number(params.get('lng'));
	const zoom = Number(params.get('zoom'));

	if (![lat, lng, zoom].some(Number.isNaN)) {
		camera = { ...camera, center: [lng, lat], zoom };
	}
}

function writeState(): void {
	setParams({
		left: state.left,
		right: state.right,
		inspect: state.inspect,
		diff: state.diff ? '1' : '0',
		debug: state.debug ? '1' : null,
		view: state.view,
		w: state.size.w === null ? null : String(state.size.w),
		h: state.size.h === null ? null : String(state.size.h),
	});
}

let cameraTimer: ReturnType<typeof setTimeout> | undefined;

function writeCamera(): void {
	clearTimeout(cameraTimer);
	cameraTimer = setTimeout(() => {
		const [lng, lat] = camera.center;
		setParams({
			lat: lat.toFixed(5),
			lng: lng.toFixed(5),
			zoom: camera.zoom.toFixed(2),
		});
	}, 250);
}

const mapsElement = element('#maps');
const diffPanel = element('#diff-panel');
const diffCanvas = element<HTMLCanvasElement>('#diff-canvas');
const diffMatch = element('#diff-match');
const diffSwatch = element('#diff-swatch');
const readout = element('#zoom-readout');
const inspectToggle = element('#inspect-toggle');
const debugToggle = element('#debug-toggle');
const diffToggle = element('#diff-toggle');

const selects: Record<Panel, HTMLSelectElement> = {
	a: element('#style-a'),
	b: element('#style-b'),
	single: element('#style-single'),
};

const sizeInputs = {
	w: element<HTMLInputElement>('#size-w'),
	h: element<HTMLInputElement>('#size-h'),
};

// `a` and `single` show the left style. `b` shows the right style.
const sideOf = (panel: Panel): Side => (panel === 'b' ? 'right' : 'left');

let maps: Partial<Record<Panel, Map>> = {};

const liveMaps = (): [Panel, Map][] =>
	Object.entries(maps).filter(
		(entry): entry is [Panel, Map] => entry[1] !== undefined,
	);

function readCamera(map: Map): Camera {
	return {
		center: map.getCenter().toArray(),
		zoom: map.getZoom(),
		bearing: map.getBearing(),
		pitch: map.getPitch(),
	};
}

function showReadout(): void {
	const [lng, lat] = camera.center;
	readout.textContent = `${lat.toFixed(3)}, ${lng.toFixed(3)} · z ${camera.zoom.toFixed(2)}`;
}

// --- Tooltips -----------------------------------------------------------

let lastHover: Hover | null = null;

// A pinned tooltip stays at the point that was clicked, so that it can be read and scrolled.
let pinned: Hover | null = null;

function hideTooltips(): void {
	for (const item of document.querySelectorAll<HTMLElement>(
		'[data-tooltip], [data-cursor]',
	)) {
		item.hidden = true;
	}
}

function place(tooltip: HTMLElement, point: Hover['point']): void {
	const pad = 14;
	const panel = tooltip.parentElement?.getBoundingClientRect();
	const box = tooltip.getBoundingClientRect();
	let x = point.x + pad;
	let y = point.y + pad;

	if (panel !== undefined && x + box.width > panel.width) {
		x = point.x - pad - box.width;
	}

	if (panel !== undefined && y + box.height > panel.height) {
		y = point.y - pad - box.height;
	}

	tooltip.style.left = `${Math.max(0, x)}px`;
	tooltip.style.top = `${Math.max(0, y)}px`;
}

// The cameras are the same, so a point is the same place on each map. The panels that the
// pointer is not over show a ghost cursor at the point.
function render({ panel: hovered, point }: Hover): void {
	for (const [panel, map] of liveMaps()) {
		const tooltip = panelElement(panel, '[data-tooltip]');
		const cursor = panelElement(panel, '[data-cursor]');

		if (state.inspect === 'off') {
			tooltip.hidden = true;
		} else {
			const features = map.queryRenderedFeatures([
				point.x,
				point.y,
			] as PointLike);
			tooltip.innerHTML = tooltipOf(map, features, state.inspect);
			tooltip.hidden = false;
			tooltip.dataset.pinned = String(pinned !== null);
			place(tooltip, point);
		}

		cursor.hidden = panel === hovered;
		cursor.style.left = `${point.x}px`;
		cursor.style.top = `${point.y}px`;
	}
}

function refresh(): void {
	const hover = pinned ?? lastHover;

	if (hover !== null) {
		render(hover);
	}
}

function setPinned(next: Hover | null): void {
	pinned = next;

	if (pinned === null) {
		hideTooltips();
	} else {
		render(pinned);
	}
}

function attachTooltip(map: Map, panel: Panel): void {
	map.on('mousemove', (event) => {
		if (pinned !== null) {
			return;
		}

		lastHover = { panel, point: { x: event.point.x, y: event.point.y } };
		render(lastHover);
	});

	map.on('mouseout', () => {
		if (pinned !== null) {
			return;
		}

		lastHover = null;
		hideTooltips();
	});

	map.on('click', (event) => {
		if (pinned === null) {
			setPinned({ panel, point: { x: event.point.x, y: event.point.y } });
		} else {
			setPinned(null);
		}
	});

	// The values of the style change with the zoom.
	map.on('move', refresh);
}

// --- Diff ---------------------------------------------------------------

let diffTimer: ReturnType<typeof setTimeout> | undefined;

function scheduleDiff(): void {
	clearTimeout(diffTimer);
	diffTimer = setTimeout(() => {
		if (maps.a === undefined || maps.b === undefined) {
			return;
		}

		const match = compare(maps.a, maps.b, diffCanvas);
		diffMatch.textContent = `${(match * 100).toFixed(2)}% match`;
		diffSwatch.style.background = match === 1 ? '#22a722' : '#d33';
	}, 250);
}

function showDiffPanel(): void {
	diffPanel.hidden = !(state.diff && state.view === 'compare');
	diffToggle.dataset.on = String(state.diff);
}

// --- Maps ---------------------------------------------------------------

let syncing = false;

function syncFrom(source: Map): void {
	if (syncing) {
		return;
	}

	syncing = true;
	camera = readCamera(source);

	for (const [, map] of liveMaps()) {
		if (map !== source) {
			map.jumpTo(camera);
		}
	}

	syncing = false;
	showReadout();
	writeCamera();
}

function applySize(): void {
	const { w, h } = state.size;
	mapsElement.dataset.sized = String(w !== null || h !== null);

	for (const [axis, value] of [
		['w', w],
		['h', h],
	] as const) {
		if (value === null) {
			mapsElement.style.removeProperty(`--map-${axis}`);
		} else {
			mapsElement.style.setProperty(`--map-${axis}`, `${value}px`);
		}
	}

	for (const [, map] of liveMaps()) {
		map.resize();
	}
}

function makeMap(panel: Panel): Map {
	const map = new Map({
		container: `map-${panel}`,
		style: styles[state[sideOf(panel)]],
		...camera,
		// The diff reads the canvas.
		canvasContextAttributes: { preserveDrawingBuffer: true },
		attributionControl: false,
	});

	map.on('move', () => syncFrom(map));
	map.on('load', () => {
		if (state.debug) {
			addDebug(map);
		}
	});
	attachTooltip(map, panel);

	if (panel !== 'single') {
		map.on('moveend', scheduleDiff);
		map.on('idle', scheduleDiff);
	}

	return map;
}

// The maps of the other view are removed, so that they do not use the GPU and the network.
function setView(view: View): void {
	const [, first] = liveMaps()[0] ?? [];

	if (first !== undefined) {
		camera = readCamera(first);
	}

	for (const [, map] of liveMaps()) {
		map.remove();
	}

	state.view = view;
	mapsElement.dataset.view = view;
	pinned = null;
	lastHover = null;
	hideTooltips();
	showDiffPanel();
	writeState();

	for (const tab of document.querySelectorAll<HTMLElement>('.tab')) {
		tab.setAttribute('aria-selected', String(tab.dataset.view === view));
	}

	const panels: Panel[] = view === 'compare' ? ['a', 'b'] : ['single'];
	maps = Object.fromEntries(panels.map((panel) => [panel, makeMap(panel)]));
	applySize();
}

// A new style resets the camera and removes the added layers.
function setStyle(panel: Panel, name: string): void {
	const side = sideOf(panel);
	state[side] = name;
	showSelects();
	writeState();

	for (const [key, map] of liveMaps()) {
		if (sideOf(key) !== side) {
			continue;
		}

		const restore = readCamera(map);
		map.setStyle(styles[name] ?? null);
		map.once('styledata', () => map.jumpTo(restore));

		if (state.debug) {
			map.once('idle', () => addDebug(map));
		}
	}
}

// --- Controls -----------------------------------------------------------

function showSelects(): void {
	for (const [panel, select] of Object.entries(selects)) {
		select.value = panel === 'b' ? state.right : state.left;
	}
}

function showInspect(): void {
	inspectToggle.dataset.mode = state.inspect;
	inspectToggle.textContent =
		state.inspect === 'off' ? 'no inspect' : `inspect ${state.inspect}`;
}

function cycleInspect(): void {
	const index = inspectModes.indexOf(state.inspect);
	state.inspect = inspectModes[(index + 1) % inspectModes.length] ?? 'data';
	showInspect();
	writeState();
	refresh();
}

function toggleDebug(): void {
	state.debug = !state.debug;
	debugToggle.dataset.on = String(state.debug);
	writeState();

	for (const [, map] of liveMaps()) {
		if (state.debug) {
			addDebug(map);
		} else {
			removeDebug(map);
		}
	}
}

function toggleDiff(): void {
	state.diff = !state.diff;
	showDiffPanel();
	writeState();
}

function randomise(): void {
	camera = {
		center: [-180 + Math.random() * 360, -60 + Math.random() * 120],
		zoom: 2 + Math.random() * 12,
		bearing: 0,
		pitch: 0,
	};
	liveMaps()[0]?.[1].jumpTo(camera);
}

for (const [panel, select] of Object.entries(selects) as [
	Panel,
	HTMLSelectElement,
][]) {
	select.append(...names.map((name) => new Option(name, name)));
	select.addEventListener('change', () => setStyle(panel, select.value));
}

for (const [axis, input] of Object.entries(sizeInputs) as [
	'w' | 'h',
	HTMLInputElement,
][]) {
	input.value = state.size[axis] === null ? '' : String(state.size[axis]);
	input.addEventListener('input', () => {
		state.size[axis] = positive(input.value);
		applySize();
		writeState();
	});
}

for (const tab of document.querySelectorAll<HTMLElement>('.tab')) {
	tab.addEventListener('click', () => {
		if (tab.dataset.view !== state.view) {
			setView(tab.dataset.view === 'single' ? 'single' : 'compare');
		}
	});
}

inspectToggle.addEventListener('click', cycleInspect);
debugToggle.addEventListener('click', toggleDebug);
diffToggle.addEventListener('click', toggleDiff);
element('#randomise').addEventListener('click', randomise);

const shortcuts: Readonly<Record<string, () => void>> = {
	i: cycleInspect,
	d: toggleDebug,
	p: toggleDiff,
};

window.addEventListener('keydown', (event) => {
	const typing =
		event.target instanceof Element &&
		event.target.matches('input, select, textarea');

	if (event.key === 'Escape' && pinned !== null) {
		setPinned(null);
		return;
	}

	if (typing || event.metaKey || event.ctrlKey) {
		return;
	}

	shortcuts[event.key]?.();
});

debugToggle.dataset.on = String(state.debug);
showSelects();
showInspect();
showReadout();
setView(state.view);
