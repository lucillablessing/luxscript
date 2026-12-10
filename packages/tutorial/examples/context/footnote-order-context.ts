import { createContext } from "luxscript";

type FootnoteOrderContext = {
	"order": string[];
};

export const {
	use:   useFootnoteOrderContext,
	layer: FootnoteOrderContextLayer,
} = createContext<FootnoteOrderContext>("footnoteOrder");

export default FootnoteOrderContextLayer;
