import { $, $comment } from "../exports.js";
const Comment = (_, lux) => {
    return $($comment, lux.directives, lux.children);
};
export default Comment;
