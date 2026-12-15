import Lux, { $, Directives, forward } from "@lux/luxscript";

export const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

export const Br: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

const Example: Lux.Component = () => {
	return (
		<p _="=">
			there's no newline here,<br/>
			but here<Br/>
			there is!
		</p>
	);
};

export default Example;
