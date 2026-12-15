import Lux, { Each }               from "@lux/luxscript";
import { useFootnoteOrderContext } from "./context/footnote-order-context.ts";

namespace Footnotes {
	export type Props = {
		"namely": Record<string, string>;
	};
}

const Footnotes: Lux.Component<Footnotes.Props> = async ({
	"namely": footnotes,
}, lux) => {
	try {
		const { order } = await useFootnoteOrderContext(lux);
		// if that succeeded, we're rendering!
		return (
			<section>
				<h2>footnotes</h2>
				<ol>
					<Each in={order}>{({ "it": name }) => (
						<li>
							<p _=">">{footnotes[name]}</p>
							<a
								id={`footnote-${name}`}
								href={`#footnote-anchor-${name}`}
							>
								back
							</a>
						</li>
					)}</Each>
				</ol>
			</section>
		);
	} catch {
		// not rendering. just do nothing
		return null;
	}
};

export default Footnotes;
