import { k as ColorKey } from "./index-C7JleZhu.mjs";
/**
 * A colour role, or a colour that is the same in all themes.
 */
type Color = ColorKey | `#${string}` | `rgb${string}` | `hsl${string}`;
type Join = 'round' | 'miter';
export { Color as n, Join as t };