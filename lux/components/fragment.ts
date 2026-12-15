import Lux, { $, anonymous } from "../exports.ts";



/**
 * Wraps multiple JSX elements in a single transparent JSX node.
 *
 * The `<Fragment/>` component, which is also known as `<_/>` (it can be
 * imported as either `Fragment` or `_` from the main luxscript module) and
 * as `<>...</>` (with no JSX tag at all), is used to group multiple, or zero,
 * JSX elements in situations where JavaScript grammar expects a single JSX
 * expression. Most often, this occurs when you want to return multiple JSX
 * elements from a function component; in that case, enclose them in
 * `<>...</>`.
 * ```tsx
 * <>
 *   <samp>Hello World!</samp>
 *   <samp>Hello again!</samp>
 * </>
 * // renders:
 * // <samp>Hello World!</samp>
 * // <samp>Hello again!</samp>
 * ```
 *
 * `<Fragment/>` takes no props, except possibly directives, of which only the
 * layout function of the `_` directive is taken into account. It takes any
 * type of children, and renders all of them.
 *
 * `<></>` is preferred over `<_/>`, which in turn is preferred over
 * `<Fragment/>`. However, it's not possible to attach directives to `<></>`,
 * and `<Fragment/>` is necessary over `<_/>` inside components that ignore
 * their first argument by assigning it to `_`, which would shadow an `_`
 * import.
 *
 * @param ...children Content to display inside the fragment.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/01-the-basics.md|tutorial: the basics}
 */
const Fragment: Lux.Component = anonymous((_, lux) => {
	return $("", lux.directives, lux.children);
});

export default Fragment;
