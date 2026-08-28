import Lux from "luxscript";

const Text: Lux.Component = (_, lux) => {
	return <p {...lux.directives}>{lux.children}</p>;
};

const Box: Lux.Component = (_, lux) => {
	return <div _>{lux.children}</div>;
};

const PlaceholderDemo: Lux.Component = () => {
	return (
		<>
			<p _="text">some text</p>
			<Text _>this is the same, since the element's name is Text</Text>
			<Text _="*">this, however, isn't, because we're not skipping p</Text>
			<Box>this is a Box</Box>
			<Text _="|&+__&">
				ancestors allow for BEM-style combinators.
				note that the fragment node is skipped here since it has no name.
				also note the layout sigil
			</Text>
			<Text _="#..classy">empty segments are also &amp;!</Text>
		</>
	);
};

export default PlaceholderDemo;
export { PlaceholderDemo as Example };
