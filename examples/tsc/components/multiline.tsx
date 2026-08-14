import Lux from "luxscript";

const Multiline: Lux.Component = () => {
	const badParagraphContents = `
		strings like this one
		will inherently render badly.
		do not do this.
		(even the ending tag got screwed)
	`;
	const goodParagraphContents = [
		"do this instead",
		"(or just write inline JSX if you can)",
	];
	return (
		<>
			<p>{badParagraphContents}</p>
			<p _="|">{goodParagraphContents}</p>
		</>
	);
};

export default Multiline;
export { Multiline as Example };
