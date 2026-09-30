import Lux,
       { _,
         Directives,
         Else,
         If }        from "luxscript";
import CodeBlockPath from "../components/code-block-path.tsx";
import FileContents  from "../components/file-contents.tsx";



namespace CodeBlock {
	export type Props = CodeBlockPath.Props;
}

const CodeBlock: Lux.Component<CodeBlock.Props> = async ({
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
			<CodeBlockPath
				file={file}
				language={language}
				showPath={showPath}
			/>
			<If true={file != null}>
				<FileContents at={file ?? ""} />
				<Else>{lux.children}</Else>
			</If>
			{endingFence}
		</_>
	);
};

export default CodeBlock;
