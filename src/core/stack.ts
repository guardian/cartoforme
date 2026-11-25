import type { GuardianTheme as Theme } from '../themes';
import type { LayerGL, LayerPart, LayerType } from './layer';
import type { Change, LayerView } from './tool';

/** One layer while it is made. Each change puts its GL on top, in order. */
export class Stack {
	private kind: LayerType | undefined;
	private readonly result: Record<string, unknown> = {};
	private readonly paint: Record<string, unknown> = {};
	private readonly layout: Record<string, unknown> = {};

	constructor(
		readonly name: string | undefined,
		private readonly theme: Theme,
	) {}

	get type(): LayerType {
		if (this.kind === undefined) {
			throw new Error(
				`The layer "${this.name ?? ''}" has no \`type\`. Give it in the first GL of the layer.`,
			);
		}
		return this.kind;
	}

	get gl(): LayerGL {
		return {
			...this.result,
			type: this.type,
			paint: { ...this.paint },
			layout: { ...this.layout },
		};
	}

	view(): LayerView {
		return { name: this.name, type: this.type, theme: this.theme, gl: this.gl };
	}

	// A method sees the layer as the changes before it made it.
	apply(change: Change): void {
		if (change === undefined || change === false) {
			return;
		}
		if (typeof change === 'function') {
			this.apply(change(this.view()));
			return;
		}
		if (isChangeList(change)) {
			for (const item of change) {
				this.apply(item);
			}
			return;
		}
		this.merge(change);
	}

	// `undefined` removes a property.
	private merge(gl: LayerPart): void {
		const { type, paint = {}, layout = {}, ...rest } = gl;
		if (type !== undefined && this.kind !== undefined && type !== this.kind) {
			throw new Error(
				`A change cannot make the "${this.kind}" layer "${this.name ?? ''}" a "${type}" layer.`,
			);
		}
		this.kind = type ?? this.kind;
		setAll(this.result, rest);
		setAll(this.paint, paint);
		setAll(this.layout, layout);
	}
}

const isChangeList = (change: Change): change is readonly Change[] =>
	Array.isArray(change);

function setAll(target: Record<string, unknown>, values: object): void {
	for (const [key, value] of Object.entries(values)) {
		if (value === undefined) {
			delete target[key];
		} else {
			target[key] = value;
		}
	}
}
