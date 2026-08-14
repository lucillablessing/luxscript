import Lux from "luxscript";

const HtmlTypes: Lux.Component = () => {
	return (
		<>
			<a href="/">Back to home page</a>
			{/* rejects undefined elements */}
			{/* @ts-expect-error */}
			<aaaaa/>
			<a
				// rejects undefined attributes
				// @ts-expect-error
				hrefffff="/"
			>
				Wrong attribute
			</a>
			<a
				// rejects attributes with wrong types
				// @ts-expect-error
				href={25}
			/>
		</>
	);
};

export default HtmlTypes;
export { HtmlTypes as Example };
