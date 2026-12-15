import { describe, it }       from "node:test";
import Lux                    from "@lux/luxscript";
import { assertFailsToRender,
         assertRenders }      from "../helpers/asserts.ts";



describe("luxscript rendering", () => {
	it("correctly renders HTML void elements", async t => {
		const exampleVoidElements = [
			"br",
			"hr",
			"img",
			"input",
			"link",
			"meta",
			"wbr",
		] as const;
		const exampleNonVoidElements = [
			"circle",
			"iframe",
			"very-cool-br",
		] as const;
		const exampleAntiquatedVoidElements = [
			"frame",
			"keygen",
			"param",
		] as const;
		for (const Tag of exampleVoidElements) {
			const description = `knows that <${Tag}> is void`;
			const expected = `<${Tag}/>\n`;
			await t.test(description, async () => {
				await assertRenders(
					<Tag/>,
					expected,
				);
			});
		}
		for (const Tag of exampleNonVoidElements) {
			const description = `knows that <${Tag}> is not void`;
			const expected = `<${Tag}></${Tag}>\n`;
			await t.test(description, async () => {
				await assertRenders(
					<Tag></Tag>,
					expected,
				);
			});
		}
		for (const Tag of exampleAntiquatedVoidElements) {
			const description = (
				`does not know that <${Tag}> is void because it's deprecated`
			);
			const expected = `<${Tag}></${Tag}>\n`;
			await t.test(description, async () => {
				await assertRenders(
					<Tag></Tag>,
					expected,
				);
			});
		}
	});

	it("correctly renders HTML void elements with attributes", async t => {
		await t.test("<input/> with one attribute", async () => {
			await assertRenders(
				<input type="number" />,
				'<input type="number" />\n',
			);
		});
		await t.test("<input/> with multiple attributes", async () => {
			await assertRenders(
				<input checked disabled required type="checkbox" />,
				'<input checked disabled required type="checkbox" />\n',
			);
		});
		await t.test("character encoding declaration", async () => {
			await assertRenders(
				<meta charset="utf-8" />,
				'<meta charset="utf-8" />\n',
			);
		});
	});

	it("correctly handles JSX self-closing tags", async t => {
		await t.test("correctly recognizes a void element", async () => {
			await assertRenders(
				<br></br>,
				'<br/>\n',
			);
		});
		await t.test("correctly recognizes a non-void element", async () => {
			await assertRenders(
				<iframe/>,
				'<iframe></iframe>\n',
			);
		});
	});

	it("correctly rejects HTML void elements with children", async t => {
		await t.test("rejects <br/> with a string", async () => {
			await assertFailsToRender(
				<br>hi!</br>,
				{ "code": "childrenInVoid" },
			);
		});
		await t.test("rejects <br/> with HTML", async () => {
			await assertFailsToRender(
				<br><br/></br>,
				{ "code": "childrenInVoid" },
			);
		});
		await t.test("rejects <br/> with an empty fragment", async () => {
			await assertFailsToRender(
				<br><></></br>,
				{ "code": "childrenInVoid" },
			);
		});
		await t.test("accepts <br/> with only empty children", async () => {
			await assertRenders(
				<br>{undefined}{null}{false}{true}{""}</br>,
				'<br/>\n',
			);
		});
	});
});
