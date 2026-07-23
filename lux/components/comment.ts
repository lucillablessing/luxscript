import * as Lux        from "../exports.ts";
import { $, $comment } from "../exports.ts";



const Comment: Lux.Component<{}, string> = (_, lux) => {
	return $($comment, lux.directives, lux.children);
};

export default Comment;
