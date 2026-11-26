import { describe, it }         from "node:test";
import Lux,
       { _,
         Comment,
         Doctype,
         unsafe }               from "luxscript";
import { AnotherTextComponent,
         TextComponent }        from "../components/simple-components.tsx";
import { assertAllRender,
         assertAllFailToRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("luxscript's raw text mode", () => {
	it("renders basic text", async t => {
		await t.test("renders an empty fragment", async () => {
			await assertRenders(
				<></>,
				'\n',
				{ documentMode: "text" },
			);
		});
		await t.test("renders a fragment with some text", async () => {
			await assertRenders(
				<>Hello from text mode</>,
				'Hello from text mode\n',
				{ documentMode: "text" },
			);
		});
		await t.test("renders components that render text", async () => {
			await assertRenders(
				<TextComponent>this child</TextComponent>,
				'hello from TextComponent and this child\n',
				{ documentMode: "text" },
			);
		});
		await t.test("renders nested components", async () => {
			await assertRenders(
				<AnotherTextComponent>this child</AnotherTextComponent>,
				'hello from AnotherTextComponent ' +
				'and this child ' +
				'and also hello from TextComponent and nothing!\n',
				{ documentMode: "text" },
			);
		});
	});

	it("ignores HTML special characters", async t => {
		await t.test("does not escape <", async () => {
			await assertRenders(
				<>{"hi! <3"}</>,
				'hi! <3\n',
				{ documentMode: "text" },
			);
		});
		await t.test("does not escape &, even in a reference", async () => {
			await assertRenders(
				<_ _="|">
					{"let lt: i32 = 5;"}
					{"let ref: &i32 = &lt;"}
				</_>,
				'let lt: i32 = 5;\n' +
				'let ref: &i32 = &lt;\n',
				{ documentMode: "text" },
			);
		});
		await t.test("ignores additionalEscapes", async () => {
			await assertRenders(
				<>{"a fragment looks like this: <>...</>"}</>,
				'a fragment looks like this: <>...</>\n',
				{
					additionalEscapes: { ">": "&gt;" },
					documentMode:      "text",
				},
			);
		});
	});

	it("disallows HTML-specific nodes", async t => {
		await t.test("disallows HTML elements", async () => {
			await assertAllFailToRender(
				[
					<html></html>,
					<html>Hello from text mode</html>,
					<a href="#">A link in text mode</a>,
					<br/>,
					<input disabled />,
				],
				{ "code": "htmlSpecificNodeInTextMode" },
				{ documentMode: "text" },
			);
		});
		await t.test("disallows HTML comments", async () => {
			await assertAllFailToRender(
				[
					<Comment/>,
					<Comment>Hello from a comment</Comment>,
				],
				{ "code": "htmlSpecificNodeInTextMode" },
				{ documentMode: "text" },
			);
		});
		await t.test("disallows HTML doctypes", async () => {
			await assertAllFailToRender(
				[
					<Doctype/>,
					<Doctype is="HTML" />,
				],
				{ "code": "htmlSpecificNodeInTextMode" },
				{ documentMode: "text" },
			);
		});
		await t.test("disallows nested bad nodes", async () => {
			await assertAllFailToRender(
				[
					<Comment/>,
					<><Comment/></>,
					<TextComponent><Comment/></TextComponent>,
				],
				{ "code": "htmlSpecificNodeInTextMode" },
				{ documentMode: "text" },
			);
		});
		await t.test("does allow raw HTML nodes", async () => {
			await assertAllRender(
				[
					<>{"pi < tau"}</>,
					<>{unsafe(html => html("pi < tau"))}</>,
				],
				'pi < tau\n',
				{ documentMode: "text" },
			);
		});
	});
});
