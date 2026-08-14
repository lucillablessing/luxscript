import Lux, { unsafe } from "luxscript";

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
export { UglyHtml as Example };
