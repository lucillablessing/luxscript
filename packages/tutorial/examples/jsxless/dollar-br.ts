import Lux, { $, Directives, forward } from "@lux/luxscript";

const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

const BrJsxless: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

const Example: Lux.Component = () => {
	// doesn't typecheck without the explicit type parameters :(
	type P = {};
	type C = Lux.Renderable;
	return $<P, C>("p", { "_": "=" },
		"there's no newline here,", $("br", null),
		"but here", $(BrJsxless, null),
		"there is!"
	);
};

export default Example;
