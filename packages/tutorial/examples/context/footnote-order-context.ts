import { createContext } from "@lux/luxscript";

type FootnoteOrderContext = {
	"order": string[];
};

export const {
	use:   useFootnoteOrderContext,
	layer: FootnoteOrderContextLayer,
} = createContext<FootnoteOrderContext>("footnoteOrder");

export default FootnoteOrderContextLayer;
