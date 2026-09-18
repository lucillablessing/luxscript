import { describe, it }         from "node:test";
import Lux                      from "luxscript";
import { assertAllRender,
         assertAllFailToRender,
         assertRenders }        from "../asserts.ts";



describe("luxscript rendering", () => {
	it("renders basic empty elements", async t => {
		await t.test("renders an empty <a> element", async () => {
			await assertRenders(
				<a></a>,
				'<a></a>\n',
			);
		});
		await t.test("renders an empty <html> element", async () => {
			await assertRenders(
				<html></html>,
				'<html></html>\n',
			);
		});
	});

	it("renders basic elements with simple text content", async t => {
		await t.test("renders one child string", async () => {
			await assertRenders(
				<samp>Hello World!</samp>,
				'<samp>Hello World!</samp>\n',
			);
		});
		await t.test("renders multiple child strings", async () => {
			await assertRenders(
				<i>
					{"first string"}
					{" "}
					{"second string"}
				</i>,
				'<i>first string second string</i>\n',
			);
		});
	});

	it("renders basic elements with an attribute", async t => {
		await t.test("renders an empty element with attribute", async () => {
			await assertRenders(
				<script src="/script.js"></script>,
				'<script src="/script.js"></script>\n',
			);
		});
		await t.test("renders a childed element with attribute", async () => {
			await assertRenders(
				<a href="#">Back to top</a>,
				'<a href="#">Back to top</a>\n',
			);
		});
		await t.test("renders multiple attributes (empty)", async () => {
			await assertRenders(
				<script src="/script.js" type="module"></script>,
				'<script src="/script.js" type="module"></script>\n',
			);
		});
		await t.test("renders multiple attributes (childed)", async () => {
			await assertRenders(
				<a id="the-link" class="good-link" href="#">Return</a>,
				'<a id="the-link" class="good-link" href="#">Return</a>\n',
			);
		});
	});

	it("renders nested elements", async t => {
		await t.test("renders a basic unordered list", async () => {
			await assertRenders(
				<ul>
					<li>First item</li>
					<li>Second item</li>
				</ul>,
				'<ul>\n' +
				'	<li>First item</li>\n' +
				'	<li>Second item</li>\n' +
				'</ul>\n',
			);
		});
		await t.test("renders a basic <main> element with <p>s", async () => {
			await assertRenders(
				<main class="dark-mode">
					<p>First paragraph</p>
					<p>Second paragraph</p>
					<aside class="light-mode">A little aside</aside>
				</main>,
				'<main class="dark-mode">\n' +
				'	<p>First paragraph</p>\n' +
				'	<p>Second paragraph</p>\n' +
				'	<aside class="light-mode">A little aside</aside>\n' +
				'</main>\n',
			);
		});
	});

	it("knows what tag names are invalid", async t => {
		const badTagNames = [
			" ",
			"\0",
			"\t",
			"!doctype",
			"?xml-stylesheet",
			"/>",
			"a href",
		] as const;
		await t.test("rejects invalid tags", async () => {
			await assertAllFailToRender(
				badTagNames.map(Tag => (
					<Tag></Tag>
				)),
				{ "code": "invalidTagName" },
			);
		});
		await t.test("rejects invalid tags with attributes", async () => {
			await assertAllFailToRender(
				badTagNames.map(Tag => (
					<Tag class="bad"></Tag>
				)),
				{ "code": "invalidTagName" },
			);
		});
		await t.test("rejects invalid nested tags", async () => {
			await assertAllFailToRender(
				badTagNames.map(Tag => (
					<html><Tag>hi!</Tag></html>
				)),
				{ "code": "invalidTagName" },
			);
		});
		await t.test("does accept an empty string for fragments", async () => {
			const Tag = "";
			await assertAllRender(
				[
					<Tag></Tag>,
					<></>,
				],
				'\n',
			);
		});
	});
});
