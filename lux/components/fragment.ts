import Lux, { $, anonymous } from "../exports.js";



const Fragment: Lux.Component = anonymous((_, lux) => {
	return $("", lux.directives, lux.children);
});

export default Fragment;
