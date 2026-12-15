import Lux, { _, Directives } from "@lux/luxscript";
import CodeBlock              from "../components/code-block.tsx";



namespace DualCodeBlock {
	export type Props = {
		"file":           CodeBlock.Props["file"];
		"first":          CodeBlock.Props["language"];
		"showPath"?:      boolean;
		"then":           CodeBlock.Props["language"];
		"alsoShowPath"?:  boolean;
		"evaluateRawly"?: boolean;
	};
}

const DualCodeBlock: Lux.Component<DualCodeBlock.Props> = ({
	file,
	first,
	showPath,
	then,
	alsoShowPath,
	evaluateRawly,
}, lux) => {
	return (
		<_ {...Directives.withAnnotationPlus(lux.directives, "|")}>
			<CodeBlock
				file={file}
				language={first}
				showPath={showPath}
			/>
			<CodeBlock
				evaluate
				evaluateRawly={evaluateRawly}
				file={file}
				language={then}
				showPath={alsoShowPath}
			/>
		</_>
	);
}

export default DualCodeBlock;
