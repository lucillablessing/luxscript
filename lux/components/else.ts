import Lux, { $ } from "../exports.ts";



/**
 * Wrapper for content to render if the `<If/>` component's condition comes
 * out false instead of true. Without an `<If/>` component as a direct parent,
 * this component acts identical to `<Fragment/>`.
 *
 * See the documentation of the `<If/>` component for more information.
 *
 * @param ...children The children to render.
 * @see {@link tutorial/14-builtin-components.md}
 */
const Else: Lux.Component = (_, lux) => {
	return $("", lux.directives, lux.children);
};

export default Else;
