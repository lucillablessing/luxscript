import * as Lux           from "../exports.ts";
import { Children }       from "../exports.ts";
import { LuxCommentNode } from "../lux.ts";



const Comment: Lux.Component<{}, string> = (_, lux) => (
	new LuxCommentNode({
		directives: lux.directives,
		children:   Children.toArray(lux.children),
	})
);

export default Comment;
