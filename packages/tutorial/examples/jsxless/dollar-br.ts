import Lux, { $, Directives, forward } from "luxscript";

export const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

export const Br: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

const Example: Lux.Component = () => {
	// doesn't typecheck without the explicit type parameters :(
	type P = {};
	type C = Lux.Renderable;
	return $<P, C>("p", { "_": "=" },
		"there's no newline here,", $("br", null),
		"but here", $(Br, null),
		"there is!"
	);
};

export default Example;
