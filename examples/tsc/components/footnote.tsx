import Lux                         from "luxscript";
import { useFootnoteOrderContext } from "../context/footnote-order-context.ts";

namespace Footnote {
	export type Props = {
		name: string;
	};
}

const Footnote: Lux.Component<Footnote.Props> = async ({ name }, lux) => {
	try {
		const { order } = await useFootnoteOrderContext(lux);
		// if this succeeds, we're in the rendering traversal,
		// so we have the order.
		return (
			<sup _="~">
				{"["}
				<a
					id={`footnote-anchor-${name}`}
					href={`#footnote-${name}`}
				>
					{order.indexOf(name)}
				</a>
				{"]"}
			</sup>
		);
	} catch {
		// we're in the traversal that determines the footnote order;
		// we haven't passed any context yet.
		// in this case, just don't do anything.
		return null;
	}
};

export default Footnote;
