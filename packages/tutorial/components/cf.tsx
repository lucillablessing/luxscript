import Lux, { If }              from "luxscript";
import { usePagesContext }      from "../contexts/pages-context.tsx";
import { useSinglePageContext } from "../contexts/single-page-context.tsx";
import { chapterRelativePath }  from "../helpers/path.ts";
import { Chapter,
         ChapterKey,
         ExternalLinkKey }      from "../helpers/types.ts";



namespace Cf {
	export type Props = {
		"at"?:       ExternalLinkKey;
		"chapter"?:  Chapter;
		"chapterN"?: ChapterKey;
	};
}

const Cf: Lux.Component<Cf.Props> = async ({
	at,
	chapter,
	chapterN,
}, lux) => {
	const {
		chapters,
		externalLinks,
		places,
	} = await usePagesContext(lux);
	const { outDirectory } = await useSinglePageContext(lux);
	const href = (
		at != null ?
		externalLinks[at] :
		chapter != null ?
		chapterRelativePath({
			"places":   places,
			"basePath": outDirectory,
			"chapter":  chapter,
		}) :
		chapterN != null ?
		chapterRelativePath({
			"places":   places,
			"basePath": outDirectory,
			"chapter":  chapters[chapterN],
		}) :
		undefined
	);
	return (
		<If true={href != null}>
			<a href={href} {...lux.directives}>
				{lux.children}
			</a>
		</If>
	);
};

export default Cf;
