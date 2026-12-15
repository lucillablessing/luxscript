import Lux,
       { $,
         Directives,
         Fragment,
         Picoparser,
         forward }   from "@lux/luxscript";

// this is the only component *both* used as an example in the tutorial
// *and* to make the tutorial itself ;)

namespace Picoparsed {
	export type Children = string;
}

const Picoparsed: Lux.Component<{}, Picoparsed.Children> = (_, lux) => {
	const children = lux.children;
	return (
		<Fragment {...Directives.withAnnotationPlus(lux.directives, "~")}>
			{children.map(parse)}
		</Fragment>
	);
};

const parse = Picoparser.from({
	// add more tag names here to your heart's content.
	// Picoparser will refuse to parse any string with a
	// tag name outside of this list, so this is a safe
	// allowlist.
	"a":        (_, lux) => $("a",    ...forward(lux)),
	"code":     (_, lux) => $("code", ...forward(lux)),
	"i":        (_, lux) => $("i",    ...forward(lux)),
	"Bold":     (_, lux) => $("b",    ...forward(lux)),
	"Emphasis": (_, lux) => $("em",   ...forward(lux)),
});

export default Picoparsed;
