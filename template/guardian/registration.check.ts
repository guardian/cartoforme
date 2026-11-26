import { light } from './theme';

// The compiler checks this file, but nothing runs it. If `tsc` reports an unused `@ts-expect-error`
// here, the `declare module` in `theme.ts` does not reach the compiler. Colour keys are then any string.
// @ts-expect-error not a colour role
light.color('nope');
