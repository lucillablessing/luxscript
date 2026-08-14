import Lux, { $ } from "luxscript";

const HtmlTypes: Lux.Component = () => {
	return $("", null,
		$("a", { "href": "/" }, "Back to home page"),
		// rejects undefined elements
		// @ts-expect-error
		$("aaaaa", null),
		$(
			"a",
			{
				// rejects undefined attributes
				// @ts-expect-error
				"hrefffff":
				"/",
			},
			"Wrong attribute",
		),
		$(
			// rejects attributes with wrong types
			// @ts-expect-error
			"a",
			{
				"href":
				25,
			},
		),
	);
};

export default HtmlTypes;
export { HtmlTypes as Example };
