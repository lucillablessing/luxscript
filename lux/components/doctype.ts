import * as Lux                   from "../exports.ts";
import { $, $doctype, anonymous } from "../exports.ts";



namespace Doctype {
	export type Props = {
		"is"?: string;
	};

	export type Children = string;
}

const Doctype: Lux.Component<Doctype.Props, Doctype.Children> = anonymous(({
	is,
}, lux) => {
	return $($doctype(is), lux.directives, lux.children);
});

export default Doctype;
