import Lux, { $ } from "../exports.ts";



const Else: Lux.Component = (_, lux) => {
	return $("", lux.directives, lux.children);
};

export default Else;
