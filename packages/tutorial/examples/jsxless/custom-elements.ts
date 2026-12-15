import Lux, { $ } from "@lux/luxscript";

const CustomElementExampleJsxless: Lux.Component = () => {
	return $("", null,
		// our custom element is recognized!
		$("custom-element", null),
		$("custom-element", { "shadow": true }),
		$("custom-element", { "shadow": false }),
		// rejects undefined custom elements
		// @ts-expect-error
		$("undefined-custom-element", null),
		$(
			"custom-element",
			{
				// rejects undefined attributes
				// @ts-expect-error
				"shade":
				true,
			},
		),
		$(
			// rejects attributes with wrong types
			// @ts-expect-error
			"custom-element",
			{
				"shadow":
				"true",
			},
		),
	);
};

export default CustomElementExampleJsxless;
