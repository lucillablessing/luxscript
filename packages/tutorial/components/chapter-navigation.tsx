import Lux, { _, If }      from "@lux/luxscript";
import Cf                  from "../components/cf.tsx";
import Picoparsed          from "../components/picoparsed.tsx";
import { usePagesContext } from "../contexts/pages-context.ts";
import { nextChapter,
         previousChapter } from "../helpers/chapter.ts";
import { ChapterKey }      from "../helpers/types.ts";



namespace ChapterNavigation {
	export type Props = {
		"chapter": ChapterKey;
	};
}

const ChapterNavigation: Lux.Component<ChapterNavigation.Props> = async ({
	chapter,
}, lux) => {
	const { chapters } = await usePagesContext(lux);
	const next         = nextChapter(chapter);
	const previous     = previousChapter(chapter);
	const nextTitle    = (
		next == null ? undefined : chapters[next]["title"]
	);
	const previousTitle = (
		previous == null ? undefined : chapters[previous]["title"]
	);
	return (
		<_ _="~">
			<If _="~}" true={previous != null}>
				<Cf _="~>" chapter={previous ?? "readme"}>
					{"\u276e previous:"}
					<Picoparsed _="<">{previousTitle}</Picoparsed>
				</Cf>
				{"\u00b7"}
			</If>
			<Cf chapter="readme">home</Cf>
			<If _="{~" true={next != null}>
				{"\u00b7"}
				<Cf _="<~" chapter={next ?? "readme"}>
					{"next:"}
					<Picoparsed _="<>">{nextTitle}</Picoparsed>
					{"\u276f"}
				</Cf>
			</If>
		</_>
	);
};

export default ChapterNavigation;
