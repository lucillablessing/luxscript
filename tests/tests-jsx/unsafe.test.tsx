import { describe, it }          from "node:test";
import Lux, { unsafe }           from "@lux/luxscript";
import { assertAllRender,
         assertRenders,
         assertUnsafeRerenders } from "../helpers/asserts.ts";



describe("unsafe()", () => {
	it("renders raw HTML", async t => {
		await t.test("renders safe text", async () => {
			await assertAllRender(
				[
					<samp>hi!</samp>,
					<samp>{unsafe(html => html("hi!"))}</samp>,
				],
				'<samp>hi!</samp>\n',
			);
		});
		await t.test("renders unescaped <", async () => {
			await assertRenders(
				<samp>{"0 < 1"}</samp>,
				'<samp>0 &lt; 1</samp>\n',
			);
			await assertRenders(
				<samp>{unsafe(html => html("0 < 1"))}</samp>,
				'<samp>0 < 1</samp>\n',
			);
		});
		await t.test("renders unescaped &", async () => {
			await assertRenders(
				<samp>{"me & you"}</samp>,
				'<samp>me &amp; you</samp>\n',
			);
			await assertRenders(
				<samp>{unsafe(html => html("me & you"))}</samp>,
				'<samp>me & you</samp>\n',
			);
		});
		await t.test("renders unescaped HTML tags", async () => {
			await assertRenders(
				<code>{"<p>"}</code>,
				'<code>&lt;p></code>\n',
			);
			await assertRenders(
				<code>{unsafe(html => html("<p>"))}</code>,
				'<code><p></code>\n',
			);
		});
	});

	it("is idempotent", async t => {
		await t.test("empty nonvoid element", async () => {
			await assertUnsafeRerenders(
				<html></html>,
			);
		});
		await t.test("simple element with child", async () => {
			await assertUnsafeRerenders(
				<p>hi!</p>,
			);
		});
		await t.test("simple element with child and attribute", async () => {
			await assertUnsafeRerenders(
				<a href="#">back to home</a>,
			);
		});
		await t.test("simple tree of elements", async () => {
			await assertUnsafeRerenders(
				<ul><li>first</li><li>second</li></ul>,
			);
		});
		await t.test("simple void element", async () => {
			await assertUnsafeRerenders(
				<br/>,
			);
		});
		await t.test("void element with attributes", async () => {
			await assertUnsafeRerenders(
				<img alt="" src="/decorative.png" />,
			);
		});
		await t.test("simple page", async () => {
			await assertUnsafeRerenders(
				<html>
					<head>
						<meta charset="utf-8" />
					</head>
					<body>
						<main><p>simple page</p></main>
					</body>
				</html>,
			);
		});
	});
});
