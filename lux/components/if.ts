import * as Lux            from "../../lux/exports.ts";
import { $, __, Children } from "../../lux/exports.ts";
import Else                from "./else.ts";



namespace If {
	export type Props = {
		true?:  unknown;
		false?: unknown;
	};
}

const If: Lux.Component<If.Props> = (props, lux) => {
	const children = Children.toArray(lux.children);
	const checkPassed = Boolean(
		(!("true"  in props) ||  props["true"]) &&
		(!("false" in props) || !props["false"])
	);
	const filteredChildren = children.filter(child => (
		checkPassed !== (
			child != null             &&
			typeof child === "object" &&
			child.type === "virtual"  &&
			child.inner(({ tag }) => tag === Else)
		)
	));
	return $(__, lux.directives, filteredChildren);
};

export default If;
