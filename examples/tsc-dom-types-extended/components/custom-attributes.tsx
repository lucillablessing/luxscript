import Lux from "luxscript";

const CustomAttributeExample: Lux.Component = () => {
	return (
		<>
			{/* our custom attributes are recognized! */}
			<button __="on click toggle .test on me">
				some hyperscript code!
			</button>
			<p
				_="="
				// undefined custom attributes are still bad
				// @ts-expect-error
				undefinedattribute="bad"
			>
				this will be reported as long as it's
				JavaScript-identifier shaped
			</p>
			<p _="=" undefined-attribute="bad">
				this is, sadly, okay
				because <code>undefined-attribute</code>
				isn't a JavaScript identifier
			</p>
			<button
				// attributes with wrong types are still bad
				// @ts-expect-error
				__={false}
			>
				what am I supposed to do?
			</button>
		</>
	);
};

export default CustomAttributeExample;
export { CustomAttributeExample as Example };
