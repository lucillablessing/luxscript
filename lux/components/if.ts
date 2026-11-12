import Lux, { $, Node } from "../exports.ts";
import Else             from "./else.ts";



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
	const children         = lux.children;
	const filteredChildren = children.filter(child => (
		checkPassed !== (
			child != null &&
			typeof child === "object" &&
			Node.tag(child) === Else
		)
	));
	return $("", lux.directives, filteredChildren);
};

export default If;
