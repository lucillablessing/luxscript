import Lux           from "luxscript";
import * as DOMTypes from "dom-types/native";

type CustomAttributes = {
	"__"?: string;
};

declare module "luxscript" {
	interface IntrinsicElements extends Lux.DeclareIntrinsicElements<DOMTypes.DOMAttributesBy, CustomAttributes> {
		"custom-element": CustomAttributes & {
			"shadow"?: boolean;
		};
	}
}
