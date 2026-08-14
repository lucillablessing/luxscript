import Lux, { $, Directives, forward } from "luxscript";

const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

const Br: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

export const Example: Lux.Component = () => {
	// doesn't typecheck without the explicit type parameters :(
	return $<{}, Lux.Renderable>("p", { "_": "=" },
		"there's no newline here,", $("br", null),
		"but here", $(Br, null),
		"there is!"
	);
};

export default Br;
