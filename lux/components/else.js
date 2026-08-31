import Lux, { $ }    from "../exports.js";



const Else                = (_, lux) => {
	return $("", lux.directives, lux.children);
};

export default Else;
