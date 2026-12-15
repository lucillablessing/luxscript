/**
 * luxscript is a minimal static site generator that consists of little more
 * than a ‘JSX runtime’ and a renderer function that turns JSX trees into
 * strings of HTML.
 *
 * For an introduction to luxscript, check out
 * {@link https://github.com/lucillablessing/luxscript/blob/main/readme.md|the tutorial on GitHub}.
 *
 * @module
 */

export *                       from "./exports.ts";
export { default as _,
         default as Fragment } from "./components/fragment.ts";
export { default as Comment }  from "./components/comment.ts";
export { default as Doctype }  from "./components/doctype.ts";
export { default as Each }     from "./components/each.ts";
export { default as Else }     from "./components/else.ts";
export { default as If }       from "./components/if.ts";
export * as default            from "./index.ts";
