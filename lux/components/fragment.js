import Lux, { $, anonymous } from "../exports.js";



const Fragment                = anonymous((_, lux) => {
	return $("", lux.directives, lux.children);
});

export default Fragment;
