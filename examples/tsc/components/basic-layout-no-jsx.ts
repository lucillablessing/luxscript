import Lux, { $, Doctype, Fragment } from "luxscript";

const BasicLayoutNoJsx: Lux.Component = (_, lux) => {
	return $(Fragment, null,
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

export const Example: Lux.Component = () => {
	return $(BasicLayoutNoJsx, null, "Hello World!");
};

export default BasicLayoutNoJsx;
