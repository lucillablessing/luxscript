import Lux, { $, anonymous } from "../exports.ts";
import { $comment }          from "../lux.ts";



namespace Comment {
	export type Children = Lux.PrimitiveChild;
}

/**
 * Creates an HTML comment.
 *
 * This component takes no props (except possibly directives, of which only
 * the layout function of the `_` directive is taken into account) and renders
 * all of its children in HTML comment delimiters, i.e. `<!--`...`-->`:
 * ```tsx
 * <Comment>
 *   I won't be visible to browsers!
 * </Comment>
 * // renders:
 * // <!--I won't be visible to browsers!-->
 * ```
 * luxscript will ensure the validity of the HTML comment's contents, and fail
 * to render if it contains forbidden sequences, such as an early `-->`.
 * Because of the limitations of luxscript at the moment, all children of the
 * `<Comment/>` component must be primitive to make this check possible. In
 * particular, fragment nodes cannot be children of `<Comment/>`.
 *
 * Many HTML comments are written with spaces around the inside of the
 * comment delimiters, i.e. `<!-- comment -->` rather than `<!--comment-->`.
 * To achieve this in luxscript, annotate the `<Comment/>` component with the
 * `_="{}"` directive, which adds spaces before and after the inside of a
 * node:
 * ```tsx
 * <Comment _="{}">
 *   this comment has spaces!
 * </Comment>
 * // renders:
 * // <!-- this comment has spaces! -->
 * ```
 *
 * @param ...children Content to display inside the HTML comment. Must consist
 * entirely of primitive renderables.
 */
const Comment: Lux.Component<{}, Comment.Children> = anonymous((_, lux) => {
	return $($comment, lux.directives, lux.children);
});

export default Comment;
