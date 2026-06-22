import * as Lux  from "../../lux/exports.ts";
import { $, __ } from "../../lux/exports.ts";



const Else: Lux.Component = (_, lux) => (
	$(__, lux.directives, lux.children)
);

export default Else;
