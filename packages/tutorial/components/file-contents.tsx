import files                    from "node:fs/promises";
import path                     from "node:path/posix";
import Lux, { unsafe }          from "luxscript";
import Blank                    from "../components/blank.tsx";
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
	const fileContents      = (
		(await files.readFile(fullPath, "utf-8"))
		.split(/\r?\n/)
		.slice(0, -1)
		.map(it => (
			it === "" ?
			<Blank/> :
			unsafe(html => html(it))
		))
	);
	return (
		<>{fileContents}</>
	);
};

export default FileContents;
