import * as Lux                   from "../exports.ts";
import { $, $comment, anonymous } from "../exports.ts";



const Comment: Lux.Component<{}, string> = anonymous((_, lux) => {
	return $($comment, lux.directives, lux.children);
});

export default Comment;
