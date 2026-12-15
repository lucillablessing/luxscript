import Lux, { $ } from "../exports.ts";



/**
 * Wrapper for content to render if the `<If/>` component's condition comes
 * out false instead of true. Without an `<If/>` component as a direct parent,
 * this component acts identical to `<Fragment/>`.
 *
 * See the documentation of the `<If/>` component for more information.
 *
 * @param ...children The children to render.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/14-builtin-components.md|tutorial: built-in components}
 */
const Else: Lux.Component = (_, lux) => {
	return $("", lux.directives, lux.children);
};

export default Else;
