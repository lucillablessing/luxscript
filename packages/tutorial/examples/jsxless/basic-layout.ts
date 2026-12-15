import Lux, { $, Doctype } from "@lux/luxscript";

export const BasicLayoutJsxless: Lux.Component = (_, lux) => {
	return $("", null,
		$(Doctype, null),
		$("html", null,
			$("head", null,
				$("meta", { "charset": "utf-8" }),
			),
			$("body", null,
				lux.children,
			),
		),
	);
};

const Example: Lux.Component = () => {
	return $(BasicLayoutJsxless, null, "Hello World!");
};

export default Example;
