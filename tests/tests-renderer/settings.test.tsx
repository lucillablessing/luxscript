import { describe, it }  from "node:test";
import Lux, { Doctype }  from "@lux/luxscript";
import { assertRenders } from "../helpers/asserts.ts";



describe("the luxscript settings object", () => {
	it("respects `additionalEscapes`", async t => {
		await t.test("as empty object", async () => {
			await assertRenders(
				<p _="~">the <code>{"<p>"}</code> element's children</p>,
				'<p>the <code>&lt;p></code> element\'s children</p>\n',
				{ additionalEscapes: {} },
			);
		});
		await t.test("as { '>': '&gt;' }", async () => {
			await assertRenders(
				<p _="~">the <code>{"<p>"}</code> element's children</p>,
				'<p>the <code>&lt;p&gt;</code> element\'s children</p>\n',
				{ additionalEscapes: { ">": "&gt;" } },
			);
		});
		await t.test("as { '\\'': '&apos;' }", async () => {
			await assertRenders(
				<p _="~">the <code>{"<p>"}</code> element's children</p>,
				'<p>the <code>&lt;p></code> element&apos;s children</p>\n',
				{ additionalEscapes: { "'": "&apos;" } },
			);
		});
		await t.test("as { '>': '&gt;', '\\'': '&apos;' }", async () => {
			await assertRenders(
				<p _="~">the <code>{"<p>"}</code> element's children</p>,
				'<p>the <code>&lt;p&gt;</code> element&apos;s children</p>\n',
				{ additionalEscapes: { ">": "&gt;", "'": "&apos;" } },
			);
		});
	});

	it("respects `allCapsDoctype`", async t => {
		await t.test("as `true`", async () => {
			await assertRenders(
				<Doctype/>,
				'<!DOCTYPE html>\n',
				{ allCapsDoctype: true },
			);
		});
		await t.test("as `false`", async () => {
			await assertRenders(
				<Doctype/>,
				'<!doctype html>\n',
				{ allCapsDoctype: false },
			);
		});
	});

	it("respects `documentMode`", async t => {
		await t.test("as 'html'", async () => {
			await assertRenders(
				<>{"pi < tau"}</>,
				'pi &lt; tau\n',
				{ documentMode: "html" },
			);
		});
		await t.test("as 'text'", async () => {
			await assertRenders(
				<>{"pi < tau"}</>,
				'pi < tau\n',
				{ documentMode: "text" },
			);
		});
	});

	it("respects `finalNewline`", async t => {
		await t.test("as `true`", async () => {
			await assertRenders(
				<html></html>,
				'<html></html>\n',
				{ finalNewline: true },
			);
		});
		await t.test("as `false`", async () => {
			await assertRenders(
				<html></html>,
				'<html></html>',
				{ finalNewline: false },
			);
		});
	});

	it("respects `htmlVoidTrailingSlash`", async t => {
		await t.test("as `true`", async () => {
			await assertRenders(
				<br/>,
				'<br/>\n',
				{ htmlVoidTrailingSlash: true },
			);
		});
		await t.test("as `false`", async () => {
			await assertRenders(
				<br/>,
				'<br>\n',
				{ htmlVoidTrailingSlash: false },
			);
		});
	});

	it("respects `indentationString`", async t => {
		await t.test("as '\\t'", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>\n' +
				'	<li></li>\n' +
				'</ul>\n',
				{ indentationString: "\t" },
			);
		});
		await t.test("as '  '", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>\n' +
				'  <li></li>\n' +
				'</ul>\n',
				{ indentationString: "  " },
			);
		});
		await t.test("as '    '", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>\n' +
				'    <li></li>\n' +
				'</ul>\n',
				{ indentationString: "    " },
			);
		});
		await t.test("as ''", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>\n' +
				'<li></li>\n' +
				'</ul>\n',
				{ indentationString: "" },
			);
		});
	});

	it("respects `indentHtmlTag`", async t => {
		await t.test("as `true`", async () => {
			await assertRenders(
				<html _="|"><body _="|"><main></main></body></html>,
				'<html>\n' +
				'	<body>\n' +
				'		<main></main>\n' +
				'	</body>\n' +
				'</html>\n',
				{ indentHtmlTag: true },
			);
		});
		await t.test("as `false`", async () => {
			await assertRenders(
				<html _="|"><body _="|"><main></main></body></html>,
				'<html>\n' +
				'<body>\n' +
				'	<main></main>\n' +
				'</body>\n' +
				'</html>\n',
				{ indentHtmlTag: false },
			);
		});
	});

	it("respects `newlineString`", async t => {
		await t.test("as '\\n'", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>\n' +
				'	<li></li>\n' +
				'</ul>\n',
				{ newlineString: "\n" },
			);
		});
		await t.test("as '\\r\\n'", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>\r\n' +
				'	<li></li>\r\n' +
				'</ul>\r\n',
				{ newlineString: "\r\n" },
			);
		});
		await t.test("as '\\r' (who would want this?)", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>\r' +
				'	<li></li>\r' +
				'</ul>\r',
				{ newlineString: "\r" },
			);
		});
		await t.test("as ''", async () => {
			await assertRenders(
				<ul><li></li></ul>,
				'<ul>' +
				'	<li></li>' +
				'</ul>',
				{ newlineString: "" },
			);
		});
	});

	it("respects `trailingSlash`", async t => {
		await t.test("as 'compact'", async () => {
			await assertRenders(
				<p><img alt="" src="/bogus.png" /><br/></p>,
				'<p>\n' +
				'	<img alt="" src="/bogus.png"/>\n' +
				'	<br/>\n' +
				'</p>\n',
				{ trailingSlash: "compact" },
			);
		});
		await t.test("as 'comfortable'", async () => {
			await assertRenders(
				<p><img alt="" src="/bogus.png" /><br/></p>,
				'<p>\n' +
				'	<img alt="" src="/bogus.png" />\n' +
				'	<br/>\n' +
				'</p>\n',
				{ trailingSlash: "comfortable" },
			);
		});
		await t.test("as 'spacious'", async () => {
			await assertRenders(
				<p><img alt="" src="/bogus.png" /><br/></p>,
				'<p>\n' +
				'	<img alt="" src="/bogus.png" />\n' +
				'	<br />\n' +
				'</p>\n',
				{ trailingSlash: "spacious" },
			);
		});
	});

	it("respects `xmlEmptyElementsVoid`", async t => {
		await t.test("as `true`", async () => {
			await assertRenders(
				<svg><circle/></svg>,
				'<svg>\n' +
				'	<circle/>\n' +
				'</svg>\n',
				{ xmlEmptyElementsVoid: true },
			);
		});
		await t.test("as `false`", async () => {
			await assertRenders(
				<svg><circle/></svg>,
				'<svg>\n' +
				'	<circle></circle>\n' +
				'</svg>\n',
				{ xmlEmptyElementsVoid: false },
			);
		});
	});
});
