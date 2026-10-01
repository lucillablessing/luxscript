import Lux,
       { _,
         Directives,
         Else,
         If }        from "luxscript";
import CodeBlockPath from "../components/code-block-path.tsx";
import Eval          from "../components/eval.tsx";
import FileContents  from "../components/file-contents.tsx";



namespace CodeBlock {
	export type Props = CodeBlockPath.Props & {
		"evaluate"?:       boolean;
		"showPath"?:       boolean;
		"thenEvaluateAs"?: CodeBlockPath.Props["language"];
	};
}

const CodeBlock: Lux.Component<CodeBlock.Props> = async ({
	evaluate = false,
	file,
	language,
	showPath = false,
	thenEvaluateAs,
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
					<Eval file={file ?? ""} />
					<Else>
						<FileContents at={file ?? ""} />
					</Else>
				</If>
				<Else>
					{lux.children}
				</Else>
			</If>
			{endingFence}
			<If true={thenEvaluateAs != null}>
				<CodeBlock evaluate file={file} language={thenEvaluateAs} />
			</If>
		</_>
	);
};

export default CodeBlock;
