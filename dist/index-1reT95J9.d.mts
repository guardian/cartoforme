import { O as ColorKey } from "./index-rPsOsuvF.mjs";
/**
 * A colour role, or a colour that is the same in all themes.
 */
type Color = ColorKey | `#${string}` | `rgb${string}` | `hsl${string}`;
type Join = 'round' | 'miter';
export { Color as n, Join as t };