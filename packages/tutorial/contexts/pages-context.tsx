import Lux,
       { createContext } from "@lux/luxscript";
import { chapters,
         externalLinks,
         pathPatterns }  from "../data/all.ts";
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
