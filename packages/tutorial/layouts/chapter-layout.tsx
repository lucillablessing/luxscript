import Lux                      from "@lux/luxscript";
import ChapterNavigation        from "../components/chapter-navigation.tsx";
import Picoparsed               from "../components/picoparsed.tsx";
import PagesContext             from "../contexts/pages-context.ts";
import SinglePageContext,
       { useSinglePageContext } from "../contexts/single-page-context.ts";
import { ChapterKey }           from "../helpers/types.ts";



namespace ChapterLayoutInner {
	export type Props = {
		"chapter": ChapterKey;
	};
}

namespace ChapterLayout {
	export type Props = ChapterLayoutInner.Props & {
		"here": string;
	};
}

const ChapterLayoutInner: Lux.Component<ChapterLayoutInner.Props> = async ({
	chapter,
}, lux) => {
	const { title } = await useSinglePageContext(lux);
	return (
		<>
			<h1 _="~"><Picoparsed>{title}</Picoparsed></h1>
			<ChapterNavigation chapter={chapter} />
			<hr/>
			{lux.children}
			<hr/>
			<ChapterNavigation chapter={chapter} />
		</>
	);
};

const ChapterLayout: Lux.Layout<ChapterLayout.Props> = ({
	chapter,
	here,
}, lux) => {
	return (
		<PagesContext>
			<SinglePageContext chapter={chapter} here={here}>
				<ChapterLayoutInner chapter={chapter}>
					{lux.children}
				</ChapterLayoutInner>
			</SinglePageContext>
		</PagesContext>
	);
};

export default ChapterLayout;
