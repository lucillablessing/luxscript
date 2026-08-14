import Lux, { $, $comment, $doctype } from "luxscript";

const BasicLayoutMagicKeys: Lux.Component = (_, lux) => {
	return $("", null,
		$($doctype(), null),
		$("html", null,
			$("head", null,
				$("meta", { "charset": "utf-8" }),
			),
			$("body", null,
				$($comment, { "_": "~" },
					" This is a lovely little HTML file.",
					" Don't you agree? -->",
				),
				lux.children,
			),
		),
	);
};

export const Example: Lux.Component = () => {
	return $(BasicLayoutMagicKeys, null, "Hello World!");
};

export default BasicLayoutMagicKeys;
