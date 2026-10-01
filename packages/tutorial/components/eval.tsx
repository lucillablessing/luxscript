import path                     from "node:path/posix";
import Lux                      from "luxscript";
import { useSinglePageContext } from "../contexts/single-page-context.tsx";



namespace Eval {
	export type Props = {
		"file": string;
	};
}

const Eval: Lux.Component<Eval.Props> = async ({
	file,
}, lux) => {
	const { baseDirectory } = await useSinglePageContext(lux);
	const fullPath          = path.resolve(baseDirectory, file);
	const modifiedPath      = path.format({
		...path.parse(fullPath),
		"base": undefined,
		"ext":  ".js",
	});
	const {
		default: Component,
	}: {
		default: Lux.Component;
	} = await import(modifiedPath);
	return (
		<Component/>
	);
};

export default Eval;
