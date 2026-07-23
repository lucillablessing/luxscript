import * as Lux              from "../exports.ts";
import { $, Children, Node } from "../exports.ts";



namespace If {
	export type Props = {
		"true"?:  unknown;
		"false"?: unknown;
	};
}

const If: Lux.Component<If.Props> = (props, lux) => {
	const children    = Children.toArray(lux.children);
	const checkPassed = Boolean(
		(!("true"  in props) ||  props["true"]) &&
		(!("false" in props) || !props["false"]),
	);
	const filteredChildren = children.filter(child => (
		checkPassed !== (
			child != null &&
			typeof child === "object" &&
			Node.getTag(child) === "Else"
		)
	));
	return $("", lux.directives, filteredChildren);
};

export default If;
