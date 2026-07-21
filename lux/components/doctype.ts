import * as Lux        from "../exports.ts";
import { $, $doctype } from "../exports.ts";



const Doctype: Lux.Component<{ "is"?: string }, string> = ({ is }, lux) => (
	$($doctype(is), lux.directives, lux.children)
);

export default Doctype;
