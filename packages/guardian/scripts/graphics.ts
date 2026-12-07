import { basemap, prepareForDatawrapper } from '#guardian/graphics/index';
import { maplibre } from '#guardian/printer/maplibre';
import { themes } from '#guardian/theme';

export const styles = Object.entries(themes).map(([mode, theme]) => ({
	mode,
	style: prepareForDatawrapper(maplibre.style(basemap, theme)),
}));
