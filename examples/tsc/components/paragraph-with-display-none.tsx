import Lux, { Directives } from "luxscript";

const ParagraphWithDisplayNone: Lux.Component = (_, lux) => {
	const directives = Directives.withStylesPlus(
		lux.directives,
		{ "display": "none" },
	);
	return <p {...directives}>{lux.children}</p>;
};

export const Example: Lux.Component = () => {
	const red = { "color": "red" };
	return (
		<>
			<ParagraphWithDisplayNone>
				I'm hidden from visual browsers!
			</ParagraphWithDisplayNone>
			<ParagraphWithDisplayNone style:set={red}>
				I am too, but notice my other styles still remain!
			</ParagraphWithDisplayNone>
		</>
	);
};

export default ParagraphWithDisplayNone;
