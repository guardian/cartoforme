export interface Theme {
	mode: 'light';
}

let ambient: Theme = { mode: 'light' };

export function getTheme(): Theme {
	return ambient;
}

export function setTheme(theme: Partial<Theme>): void {
	ambient = { ...ambient, ...theme };
}

export function withTheme<T>(theme: Partial<Theme>, fn: () => T): T {
	const previous = ambient;
	ambient = { ...ambient, ...theme };
	try {
		return fn();
	} finally {
		ambient = previous;
	}
}

export function currentTheme(theme?: Partial<Theme>): Theme {
	if (!theme) {
		return ambient;
	}
	return { ...ambient, ...theme };
}
