import Lux, { $, Directives, forward } from "luxscript";

const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

const Br: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

export const Example: Lux.Component = () => {
	return (
		<p _="=">
			there's no newline here,<br/>
			but here<Br/>
			there is!
		</p>
	);
};

export default Br;
