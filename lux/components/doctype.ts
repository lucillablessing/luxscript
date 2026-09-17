import Lux, { $, anonymous } from "../exports.ts";
import { $doctype }          from "../lux.ts";



namespace Doctype {
	export type Props = {
		"is"?: string;
	};

	export type Children = Lux.EmptyChild;
}

const Doctype: Lux.Component<Doctype.Props, Doctype.Children> = anonymous(({
	is,
}, lux) => {
	return $($doctype(is), lux.directives, lux.children);
});

export default Doctype;
