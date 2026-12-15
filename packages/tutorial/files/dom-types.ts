import Lux           from "@lux/luxscript";
import * as DOMTypes from "dom-types/native";

declare module "@lux/luxscript" {
	interface IntrinsicElements extends Lux.DeclareIntrinsicElements<DOMTypes.DOMAttributesBy> {}
}
