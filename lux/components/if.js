import { $, Children } from "../exports.js";
import Else from "./else.js";
const If = (props, lux) => {
    const children = Children.toArray(lux.children);
    const checkPassed = Boolean((!("true" in props) || props["true"]) &&
        (!("false" in props) || !props["false"]));
    const filteredChildren = children.filter(child => (checkPassed !== (child != null &&
        typeof child === "object" &&
        child.type === "virtual" &&
        child.inner(({ tag }) => tag === Else))));
    return $("", lux.directives, filteredChildren);
};
export default If;
