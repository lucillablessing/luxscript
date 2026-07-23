import { $, $doctype } from "../exports.js";
const Doctype = ({ is, }, lux) => ($($doctype(is), lux.directives, lux.children));
export default Doctype;
