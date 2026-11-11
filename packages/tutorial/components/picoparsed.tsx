import Lux, { $, Directives, Fragment, Picoparser, forward } from "luxscript";



namespace Picoparsed {
	export type Children = string;
}

const Picoparsed: Lux.Component<{}, Picoparsed.Children> = async (_, lux) => {
	const parse = Picoparser.from({
		"code": (_, lux) => $("code", ...forward(lux)),
	});
	const children       = lux.children;
	const stringChildren = children.join("");
	return (
		<Fragment {...Directives.withAnnotationPlus(lux.directives, "~")}>
			{await parse(stringChildren)}
		</Fragment>
	);
};

export default Picoparsed;
