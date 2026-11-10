import path                     from "node:path/posix";
import Lux                      from "luxscript";
import StringContents           from "../components/string-contents.tsx";
import { useSinglePageContext } from "../contexts/single-page-context.tsx";



namespace Eval {
	export type Props = {
		"file": string;
		"raw"?: boolean;
	};
}

const Eval: Lux.Component<Eval.Props> = async ({
	file,
	raw,
}, lux) => {
	const { baseDirectory } = await useSinglePageContext(lux);
	const fullPath          = path.resolve(baseDirectory, file);
	const modifiedPath      = path.format({
		...path.parse(fullPath),
		"base": undefined,
		"ext":  ".js",
	});
	if (raw) {
		const {
			default: children,
		}: {
			default: string;
		} = await import(modifiedPath);
		return (
			<StringContents>
				{children}
			</StringContents>
		)
	} else {
		const {
			default: Component,
		}: {
			default: Lux.Component;
		} = await import(modifiedPath);
		return (
			<Component/>
		);
	}
};

export default Eval;
