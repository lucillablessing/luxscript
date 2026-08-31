import Lux, { $ }    from "../exports.js";



const Else: Lux.Component = (_, lux) => {
	return $("", lux.directives, lux.children);
};

export default Else;
