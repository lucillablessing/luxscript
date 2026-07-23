import * as Lux from "../exports.ts";
import { $ }    from "../exports.ts";



const Fragment: Lux.Component = (_, lux) => {
	return $("", lux.directives, lux.children);
};

export default Fragment;
