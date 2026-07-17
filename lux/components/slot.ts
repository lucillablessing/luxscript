import * as Lux from "../exports.ts";
import { $ }    from "../exports.ts";



namespace Slot {
	export type Props = {
		"children": Lux.Renderable[];
	};
}

const Slot: Lux.Component<Slot.Props> = ({ children }, lux) => (
	$("", lux.directives, children)
);

export default Slot;
