import Lux, { $ } from "luxscript";

const CustomAttributeExample: Lux.Component = () => {
	return $("", null,
		// our custom attributes are recognized!
		$("button", { "__": "on click toggle .test on me" },
			"some hyperscript code!",
		),
		$(
			"p",
			{
				"_":
				"=",
				// undefined custom attributes are still bad
				// @ts-expect-error
				"undefinedattribute":
				"bad",
			},
			"this will be reported",
		),
		$(
			"p",
			{
				"_":
				"=",
				// unlike in JSX, these will be reported too!
				// @ts-expect-error
				"undefined-attribute":
				"bad",
			},
			"this will also be reported!"
		),
		$(
			// attributes with wrong types are still bad
			// @ts-expect-error
			"button",
			{
				"__":
				false,
			},
			"what am I supposed to do?",
		),
	);
};

export default CustomAttributeExample;
export { CustomAttributeExample as Example };
