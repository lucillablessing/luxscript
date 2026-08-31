import Lux, { $, $comment, anonymous } from "../exports.js";



const Comment: Lux.Component<{}, string> = anonymous((_, lux) => {
	return $($comment, lux.directives, lux.children);
});

export default Comment;
