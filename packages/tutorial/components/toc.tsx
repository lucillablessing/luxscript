import Lux, { Each }       from "luxscript";
import { usePagesContext } from "../contexts/pages-context.tsx";
import Cf                  from "../components/cf.tsx";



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
						<Cf chapter={it}>{it["title"]}</Cf>
					</li>
				)}</Each>
			</ol>
		</>
	);
};

export default Toc;
