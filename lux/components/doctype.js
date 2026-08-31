import Lux, { $, $doctype, anonymous } from "../exports.js";











const Doctype                                                 = anonymous(({
	is,
}, lux) => {
	return $($doctype(is), lux.directives, lux.children);
});

export default Doctype;
