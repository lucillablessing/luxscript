import Lux, { $, Fragment, Picoparser, forward } from "luxscript";

const parse = Picoparser.from({
	"Link":     (_, lux) => $("a",  ...forward(lux)),
	"Bold":     (_, lux) => $("b",  ...forward(lux)),
	"Emphasis": (_, lux) => $("em", ...forward(lux)),
	"Italic":   (_, lux) => $("i",  ...forward(lux)),
});

const Picoparsed: Lux.Component<{}, string> = async (_, lux) => {
	const children = lux.children;
	const contents = children.join(" ");
	return <Fragment _="~">{await parse(contents)}</Fragment>;
};

export default Picoparsed;
