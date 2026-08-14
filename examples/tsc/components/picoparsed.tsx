import Lux,
       { $,
         Picoparser,
         forward }   from "luxscript";

const Picoparsed: Lux.Component<{}, string> = async (_, lux) => {
	const contents = lux.children.join(" ");
	const parse = Picoparser.from({
		"_":      Lux.Fragment,
		"Bold":   (_, lux) => $("b", ...forward(lux)),
		"Italic": (_, lux) => $("i", ...forward(lux)),
		"Link":   (_, lux) => $("a", ...forward(lux)),
	});
	return <>{await parse(`<_ _="~">${contents}</_>`)}</>;
};

export default Picoparsed;
