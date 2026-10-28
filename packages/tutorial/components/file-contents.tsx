import files                    from "node:fs/promises";
import path                     from "node:path/posix";
import Lux                      from "luxscript";
import StringContents           from "../components/string-contents.tsx";
import { useSinglePageContext } from "../contexts/single-page-context.tsx";



namespace FileContents {
	export type Props = {
		"at": string;
	};
}

const FileContents: Lux.Component<FileContents.Props> = async ({
	at,
}, lux) => {
	const { baseDirectory } = await useSinglePageContext(lux);
	const fullPath          = path.resolve(baseDirectory, at);
	const fileContents      = await files.readFile(fullPath, "utf-8");
	return (
		<StringContents>{fileContents}</StringContents>
	);
};

export default FileContents;
