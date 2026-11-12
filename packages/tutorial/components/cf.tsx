import Lux, { If }              from "luxscript";
import { usePagesContext }      from "../contexts/pages-context.tsx";
import { useSinglePageContext } from "../contexts/single-page-context.tsx";
import { chapterRelativePath }  from "../helpers/path.ts";
import { Chapter,
         ChapterKey,
         ExternalLinkKey }      from "../helpers/types.ts";



namespace Cf {
	export type Props = {
		"at"?:         ExternalLinkKey;
		"chapter"?:    ChapterKey;
		"rawChapter"?: Chapter;
	};
}

const Cf: Lux.Component<Cf.Props> = async ({
	at,
	chapter,
	rawChapter,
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
			"chapter":  chapters[chapter],
		}) :
		rawChapter != null ?
		chapterRelativePath({
			"places":   places,
			"basePath": outDirectory,
			"chapter":  rawChapter,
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
