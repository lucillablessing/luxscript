import path                    from "node:path/posix";
import Lux, { createContext }  from "luxscript";
import PagesContext,
       { usePagesContext }     from "../contexts/pages-context.tsx";
import { chapterAbsolutePath } from "../helpers/path.ts";
import { Chapter }             from "../helpers/types.ts";



type SinglePageContextPayload = Lux.Types.Spread<
	Chapter,
	{
		"baseDirectory": string;
		"basePath":      string;
		"outDirectory":  string;
		"outPath":       string;
	}
>;

namespace SinglePageContext {
	export type Payload = SinglePageContextPayload;

	export type Props = {
		"chapter": keyof PagesContext.Payload["chapters"];
		"here":    string;
	};
}

const SinglePageContext: Lux.Component<SinglePageContext.Props> = async ({
	chapter,
	here,
}, lux) => {
	const { chapters, places } = await usePagesContext(lux);
	const thisChapter          = chapters[chapter];
	const outPath              = chapterAbsolutePath({
		"chapter": thisChapter,
		"places":  places,
	});
	const contextValue = {
		...thisChapter,
		"baseDirectory": path.dirname(here),
		"basePath":      here,
		"outDirectory":  path.dirname(outPath),
		"outPath":       outPath,
	} as const;
	return (
		<SinglePageContextLayer value={contextValue}>
			{lux.children}
		</SinglePageContextLayer>
	);
};

export const {
	"layer": SinglePageContextLayer,
	"use":   useSinglePageContext,
} = createContext<SinglePageContextPayload>("singlePageContext");

export default SinglePageContext;
