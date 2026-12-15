import Lux, { Each }       from "@lux/luxscript";
import Cf                  from "../components/cf.tsx";
import Picoparsed          from "../components/picoparsed.tsx";
import { usePagesContext } from "../contexts/pages-context.tsx";



const Toc: Lux.Component = async (_, lux) => {
	const { chapters } = await usePagesContext(lux);
	const chaptersInOrder = (
		Object.entries(chapters)
		.filter(([, value]) => !("isInRoot" in value))
		.toSorted(([a, ], [b, ]) => Number.parseInt(a) - Number.parseInt(b))
		.map(([, value]) => value)
	);
	return (
		<>
			<h2>contents</h2>
			<ol start={0}>
				<Each in={chaptersInOrder}>{({ it }) => (
					<li _="~">
						<Cf _="~" rawChapter={it}>
							<Picoparsed>{it["title"]}</Picoparsed>
						</Cf>
					</li>
				)}</Each>
			</ol>
		</>
	);
};

export default Toc;
