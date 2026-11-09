import Lux           from "luxscript";
import * as DOMTypes from "dom-types/native";

declare module "luxscript" {
	interface IntrinsicElements extends Lux.DeclareIntrinsicElements<DOMTypes.DOMAttributesBy> {}
}
