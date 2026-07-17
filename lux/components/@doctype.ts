import * as Lux           from "../exports.ts";
import { LuxDoctypeNode } from "../lux.ts";



const Doctype: Lux.Component<{ "is"?: string }> = ({ "is": doctype }) => (
	new LuxDoctypeNode({
		doctype: doctype,
	})
);

export default Doctype;
