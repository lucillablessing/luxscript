import * as Lux    from "../exports.ts";
import { $, Node } from "../exports.ts";



namespace If {
	export type Props = {
		"true"?:  unknown;
		"false"?: unknown;
	};
}

const If: Lux.Component<If.Props> = (props, lux) => {
	const checkPassed = Boolean(
		(!("true"  in props) ||  props["true"]) &&
		(!("false" in props) || !props["false"]),
	);
	const filteredChildren = lux.children.filter(child => (
		checkPassed !== (
			child != null &&
			typeof child === "object" &&
			Node.getTag(child) === "Else"
		)
	));
	return $("", lux.directives, filteredChildren);
};

export default If;
