import * as Lux from "../exports.ts";
import { $ }    from "../exports.ts";



const Else: Lux.Component = (_, lux) => {
	return $("", lux.directives, lux.children);
};

export default Else;
