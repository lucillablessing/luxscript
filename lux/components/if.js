import { $, Children, Node } from "../exports.js";
const If = (props, lux) => {
    const children = Children.toArray(lux.children);
    const checkPassed = Boolean((!("true" in props) || props["true"]) &&
        (!("false" in props) || !props["false"]));
    const filteredChildren = children.filter(child => (checkPassed !== (child != null &&
        typeof child === "object" &&
        Node.getTag(child) === "Else")));
    return $("", lux.directives, filteredChildren);
};
export default If;
