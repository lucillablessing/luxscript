import Lux, { If }              from "@lux/luxscript";
import { usePagesContext }      from "../contexts/pages-context.tsx";
import { useSinglePageContext } from "../contexts/single-page-context.tsx";
import { chapterRelativePath,
         toPosix }              from "../helpers/path.ts";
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
		toPosix(chapterRelativePath({
			"places":   places,
			"basePath": outDirectory,
			"chapter":  chapters[chapter],
		})) :
		rawChapter != null ?
		toPosix(chapterRelativePath({
			"places":   places,
			"basePath": outDirectory,
			"chapter":  rawChapter,
		})) :
		undefined
	);
	return (
		<If true={href != null}>
			<a {...lux.directives} href={href}>
				{lux.children}
			</a>
		</If>
	);
};

export default Cf;
