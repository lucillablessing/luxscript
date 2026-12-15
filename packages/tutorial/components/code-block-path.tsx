import Lux                 from "@lux/luxscript";
import Blank               from "../components/blank.tsx";
import { usePagesContext } from "../contexts/pages-context.tsx";
import { PathPatternKey }  from "../helpers/types.ts";



namespace CodeBlockPath {
	export type Props = Lux.Types.Undepartial<{
		"file"?:     string;
		"language"?: PathPatternKey;
	}>;
}

const CodeBlockPath: Lux.Component<CodeBlockPath.Props> = async ({
	file,
	language,
}, lux) => {
	const { pathPatterns } = await usePagesContext(lux);
	const printedPath = (
		file == null                   ||
		language == null               ||
		pathPatterns[language] == null ?
		undefined                      :
		[
			file.replace(/^.*$/, pathPatterns[language]),
			<Blank/>,
		]
	);
	return (
		<>{printedPath}</>
	);
};

export default CodeBlockPath;
