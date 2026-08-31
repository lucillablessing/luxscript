import Lux, { $, $comment, anonymous } from "../exports.js";



const Comment                            = anonymous((_, lux) => {
	return $($comment, lux.directives, lux.children);
});

export default Comment;
