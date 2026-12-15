import Lux, { $, Node } from "../exports.ts";
import Else             from "./else.ts";



namespace If {
	export type Props = {
		"true"?:  unknown;
		"false"?: unknown;
	};
}

/**
 * Conditionally renders content.
 *
 * The `<If/>` component is the luxscript equivalent of an if statement. It
 * takes two optional props `true` and `false`, which can take on any values.
 * These values are tested for truthiness. If all supplied props have truthy
 * values, `<If/>` will render all of its children that are not `<Else/>`
 * nodes; otherwise, it will render only the `<Else/>` nodes.
 * ```tsx
 * <If true={4 % 2 === 0}>
 *   4 is even
 *   <Else>4 is odd, how odd!</Else>
 * </If>
 * // renders:
 * // 4 is even
 * ```
 * The `<Else/>` nodes must be direct children of the `<If/>` to be
 * recognized as ‘matched up’ with it; any `<Else/>` node that doesn't have
 * an `<If/>` as a direct parent simply acts as a `<Fragment/>`.
 *
 * Typically, there is only one `<Else/>` node, at the very end of the
 * `<If/>`, but any number of them at any position within the `<If/>` is
 * permitted, as long as they are direct children of the `<If/>`.
 *
 * @param true A value which, if supplied, must be truthy in order to render
 * the non-`<Else/>` content.
 * @param false A value which, if supplied, must be falsy in order to render
 * the non-`<Else/>` content.
 * @param ...children The children to render, of which, if the condition comes
 * out to true, only those that aren't `<Else/>` nodes will be rendered,
 * otherwise only the `<Else/>` nodes will be rendered.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/14-builtin-components.md|tutorial: built-in components}
 */
const If: Lux.Component<If.Props> = (props, lux) => {
	const checkPassed = Boolean(
		(!("true"  in props) ||  props["true"]) &&
		(!("false" in props) || !props["false"]),
	);
	const children         = lux.children;
	const filteredChildren = children.filter(child => (
		checkPassed !== (
			child != null &&
			typeof child === "object" &&
			Node.tag(child) === Else
		)
	));
	return $("", lux.directives, filteredChildren);
};

export default If;
