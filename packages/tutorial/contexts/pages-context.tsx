import Lux,
       { createContext } from "luxscript";
import chapters          from "../data/chapters.json"       with { "type": "json" };
import externalLinks     from "../data/external-links.json" with { "type": "json" };
import pathPatterns      from "../data/path-patterns.json"  with { "type": "json" };
import places            from "../helpers/places.ts";
import { Chapters,
         ExternalLinks,
         PathPatterns,
         Places }        from "../helpers/types.ts";



type PagesContextPayload = {
	"chapters":      Chapters;
	"externalLinks": ExternalLinks;
	"pathPatterns":  PathPatterns;
	"places":        Places;
};

namespace PagesContext {
	export type Payload = PagesContextPayload;
}

const PagesContext: Lux.Component = (_, lux) => {
	const contextValue = {
		"chapters":      chapters,
		"externalLinks": externalLinks,
		"pathPatterns":  pathPatterns,
		"places":        places,
	} as const;
	return (
		<PagesContextLayer value={contextValue}>
			{lux.children}
		</PagesContextLayer>
	);
};

export const {
	"layer": PagesContextLayer,
	"use":   usePagesContext,
} = createContext<PagesContextPayload>("pagesContext");

export default PagesContext;
