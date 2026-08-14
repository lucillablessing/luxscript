import Lux from "luxscript";

const CustomElementExample: Lux.Component = () => {
	return (
		<>
			{/* our custom element is recognized! */}
			<custom-element />
			<custom-element shadow />
			<custom-element shadow={false} />
			{/* rejects undefined custom elements */}
			{/* @ts-expect-error */}
			<undefined-custom-element />
			<custom-element
				// rejects undefined attributes
				// @ts-expect-error
				shade
			/>
			<custom-element
				// rejects attributes with wrong types
				// @ts-expect-error
				shadow="true"
			/>
		</>
	);
};

export default CustomElementExample;
export { CustomElementExample as Example };
