import Lux, { Each }               from "luxscript";
import footnotes                   from "../data/footnotes.json" with { type: "json" };
import { useFootnoteOrderContext } from "../context/footnote-order-context.ts";

const Footnotes: Lux.Component = async (_, lux) => {
	try {
		const { order } = await useFootnoteOrderContext(lux);
		// if that succeeded, we're rendering!
		const footnotesRecord: Record<string, string> = footnotes;
		return (
			<ol>
				<Each in={order}>{({ it: name }) => (
					<li>
						<p _=">">{footnotesRecord[name]}</p>
						<a
							id={`footnote-${name}`}
							href={`#footnote-anchor-${name}`}
						>
							back
						</a>
					</li>
				)}</Each>
			</ol>
		);
	} catch {
		// not rendering. just do nothing
		return null;
	}
};

export default Footnotes;
