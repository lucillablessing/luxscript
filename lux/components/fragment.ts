import * as Lux         from "../exports.ts";
import { $, anonymous } from "../exports.ts";



const Fragment: Lux.Component = anonymous((_, lux) => {
	return $("", lux.directives, lux.children);
});

export default Fragment;
