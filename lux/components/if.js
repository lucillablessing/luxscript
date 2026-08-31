import Lux, { $, Node } from "../exports.js";










const If                          = (props, lux) => {
	const checkPassed = Boolean(
		(!("true"  in props) ||  props["true"]) &&
		(!("false" in props) || !props["false"]),
	);
	const filteredChildren = lux.children.filter(child => (
		checkPassed !== (
			child != null &&
			typeof child === "object" &&
			Node.tag(child) === "Else"
		)
	));
	return $("", lux.directives, filteredChildren);
};

export default If;
