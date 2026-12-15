import Lux from "@lux/luxscript";

const Multiline: Lux.Component = () => {
	const badParagraphContents = `
		strings like this one
		will inherently render badly.
		do not do this.
		(even the ending tag got screwed)
	`;
	const goodParagraphContents: string[] = [
		"do this instead",
		"(or just write inline JSX if you can)",
	] as const;
	return (
		<>
			<p>{badParagraphContents}</p>
			<p _="|">{goodParagraphContents}</p>
		</>
	);
};

export default Multiline;
