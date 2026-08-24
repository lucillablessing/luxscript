import Lux from "luxscript";

const Text: Lux.Component = (_, lux) => {
	return <p {...lux.directives}>{lux.children}</p>;
};

const UnderscoreDemo: Lux.Component = () => {
	return (
		<>
			<Text _=".look-a-class">classy!</Text>
			<Text _="#my-id.classy.another-class">very classy!</Text>
			<Text _="#my-id .classy .another-class">spaces work too</Text>
			<Text _="just-a-class">first class can omit the dot</Text>
			<Text _="#my-id just-a-class">can omit it after spaces too</Text>
			<Text _="|">“block element”-like output!</Text>
			<Text _=".classy|">this also works</Text>
			<Text _="|.classy">so does this!</Text>
			<Text _>
				default class is element itself in kebab case
			</Text>
			<Text _="&">
				this is equivalent; &amp; is a placeholder
			</Text>
			<Text _="&+">
				this is my parent
			</Text>
		</>
	);
};

export default UnderscoreDemo;
export { UnderscoreDemo as Example };
