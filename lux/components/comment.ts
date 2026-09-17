import Lux, { $, $comment, anonymous } from "../exports.ts";



namespace Comment {
	export type Children = Lux.PrimitiveChild;
}

const Comment: Lux.Component<{}, Comment.Children> = anonymous((_, lux) => {
	return $($comment, lux.directives, lux.children);
});

export default Comment;
