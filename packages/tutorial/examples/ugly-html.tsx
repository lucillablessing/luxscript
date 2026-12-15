import Lux, { unsafe } from "@lux/luxscript";

const UglyHtml: Lux.Component = () => {
	return unsafe(html => (
		<>
			<p
				>the ugly layout of this will be lost</p>
			{html(`<p
				>but not of this</p>
			`)}
		</>
	));
};

export default UglyHtml;
