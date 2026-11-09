import Lux,
       { _,
         Directives,
         Else,
         If }         from "luxscript";
import CodeBlockPath  from "../components/code-block-path.tsx";
import Eval           from "../components/eval.tsx";
import FileContents   from "../components/file-contents.tsx";
import StringContents from "../components/string-contents.tsx";



namespace CodeBlock {
	export type Props = CodeBlockPath.Props & Lux.Types.Undepartial<{
		"evaluate"?:      boolean;
		"evaluateRawly"?: boolean;
		"showPath"?:      boolean;
	}>;

	export type Children = string | undefined;
}

const CodeBlock: Lux.Component<CodeBlock.Props, CodeBlock.Children> = async ({
	evaluate = false,
	evaluateRawly = false,
	file,
	language,
	showPath = false,
}, lux) => {
	const fence         = "```";
	const startingFence = `${fence}${language ?? ""}`;
	const endingFence   = `${fence}`;
	return (
		<_ {...Directives.withAnnotationPlus(lux.directives, "|")}>
			{startingFence}
			<If true={showPath}>
				<CodeBlockPath
					file={file}
					language={language}
				/>
			</If>
			<If true={file != null}>
				<If true={evaluate}>
					<Eval file={file ?? ""} raw={evaluateRawly} />
					<Else>
						<FileContents at={file ?? ""} />
					</Else>
				</If>
				<Else>
					<StringContents>{lux.children}</StringContents>
				</Else>
			</If>
			{endingFence}
		</_>
	);
};

export default CodeBlock;
