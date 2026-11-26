import { describe, it }         from "node:test";
import Lux, { unsafe }          from "luxscript";
import { TestComponent }        from "../components/simple-components.tsx";
import { assertAllFailToRender,
         assertAllRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("luxscript rendering", () => {
	const rawTextElements = [
		"script",
		"style",
	] as const;
	const escapableRawTextElements = [
		"textarea",
		"title",
	] as const;
	const exampleNeitherElements = [
		"html",
		"pre",
		"samp",
	] as const;
	const rawOrEscapableRawTextElements = [
		...rawTextElements,
		...escapableRawTextElements,
	] as const;
	const exampleNonRawTextElements = [
		...escapableRawTextElements,
		...exampleNeitherElements,
	] as const;

	it("correctly renders HTML raw text elements", async t => {
		const characters = ["<", "&"] as const;
		for (const Tag of rawTextElements) {
			for (const character of characters) {
				const description = `doesn't escape ${character} in <${Tag}>`;
				const expected = `<${Tag}>${character}</${Tag}>\n`;
				await t.test(description, async () => {
					await assertRenders(
						<Tag>{character}</Tag>,
						expected,
					);
				});
			}
		}
		for (const Tag of exampleNonRawTextElements) {
			for (const character of characters) {
				const description = `does escape ${character} in <${Tag}>`;
				const escapedCharacter = (
					character === "<" ? "&lt;" : "&amp;"
				);
				const expected = `<${Tag}>${escapedCharacter}</${Tag}>\n`;
				await t.test(description, async () => {
					await assertRenders(
						<Tag>{character}</Tag>,
						expected,
					);
				});
			}
		}
	});

	it("avoids escaping in real uses of raw text elements", async t => {
		await t.test("avoids escaping < in <script>", async () => {
			await assertRenders(
				<script>{"console.log(2 + 2 < 5);"}</script>,
				'<script>console.log(2 + 2 < 5);</script>\n',
			);
		});
		await t.test("avoids escaping & in <script>", async () => {
			await assertRenders(
				<script>{"console.log(2 & 3 === 1);"}</script>,
				'<script>console.log(2 & 3 === 1);</script>\n',
			);
		});
		await t.test("avoids escaping < in <style>", async () => {
			await assertRenders(
				<style _="=">
					{"@media (width < 768px) { /* mobile layout */ }"}
				</style>,
				'<style>\n' +
				'	@media (width < 768px) { /* mobile layout */ }\n' +
				'</style>\n',
			);
		});
		await t.test("avoids escaping & in <style>", async () => {
			await assertRenders(
				<style _="=">
					{"html { & > body { background: white; } }"}
				</style>,
				'<style>\n' +
				'	html { & > body { background: white; } }\n' +
				'</style>\n',
			);
		});
	});

	it("bans nonprimitives inside (escapable) raw text elements", async t => {
		for (const Tag of rawOrEscapableRawTextElements) {
			const description = `bans nonprimitives inside <${Tag}>`;
			await t.test(description, async () => {
				await assertAllFailToRender(
					[
						<Tag><strong>more html</strong></Tag>,
						<Tag><></></Tag>,
						<Tag><TestComponent/></Tag>,
					],
					{ "code": "nonPrimitiveChildrenInRawText" },
				);
			});
		}
		for (const Tag of rawOrEscapableRawTextElements) {
			const description = `doesn't ban primitives inside <${Tag}>`;
			const expected = `<${Tag}>25</${Tag}>\n`;
			await t.test(description, async () => {
				await assertAllRender(
					[
						<Tag>25</Tag>,
						<Tag>{"25"}</Tag>,
						<Tag>{25}</Tag>,
						<Tag>{25n}</Tag>,
						<Tag>{undefined}{null}{false}{""}25</Tag>,
						<Tag>{unsafe(html => html("25"))}</Tag>,
					],
					expected,
				);
			});
		}
		for (const Tag of exampleNeitherElements) {
			const description = `doesn't ban nonprimitives inside <${Tag}>`;
			const expected = `<${Tag}><strong>more html</strong></${Tag}>\n`;
			await t.test(description, async () => {
				await assertRenders(
					<Tag _="~"><strong>more html</strong></Tag>,
					expected,
				);
			});
		}
	});

	it("rejects end-tag-likes in (escapable) raw text elements", async t => {
		const badScriptContents = [
			["console.log('</script>');"],
			["console.log('</script ');"],
			["console.log('</script/');"],
			["console.log(`</script", ">`);",],
		] as const;
		const badStyleContents = [
			["div[data-oops=\"</style>\"] {}"],
			["div[data-oops=\"</style \"] {}"],
			["div[data-oops=\"</style/\"] {}"],
			["div[data-oops=\"</style >\"] {}"],
		] as const;
		for (const contents of badScriptContents) {
			const stringContents = JSON.stringify(contents);
			const unsafeContents = unsafe(html => contents.map(html));
			const description = `rejects ${stringContents} in <script>`;
			await t.test(description, async () => {
				await assertAllFailToRender(
					[
						<script _="~">{contents}</script>,
						<script _="|">{contents}</script>,
					],
					{ "code": "invalidRawText" },
				);
			});
			await t.test("even in unsafe HTML", async () => {
				await assertAllFailToRender(
					[
						<script _="~">{unsafeContents}</script>,
						<script _="|">{unsafeContents}</script>,
					],
					{ "code": "invalidRawText" },
				)
			});
		}
		await t.test("accepts `</script` followed by apostrophe", async () => {
			await assertRenders(
				<script>{"console.log('</script' + '>');"}</script>,
				'<script>console.log(\'</script\' + \'>\');</script>\n',
			);
		});
		await t.test("accepts `</script` followed by backslash", async () => {
			await assertRenders(
				<script>{"console.log('</script\\x3e');"}</script>,
				'<script>console.log(\'</script\\x3e\');</script>\n',
			);
		});
		for (const contents of badStyleContents) {
			const stringContents = JSON.stringify(contents);
			const unsafeContents = unsafe(html => contents.map(html));
			const description = `rejects ${stringContents} in <style>`;
			await t.test(description, async () => {
				await assertAllFailToRender(
					[
						<style _="~">{contents}</style>,
						<style _="|">{contents}</style>,
					],
					{ "code": "invalidRawText" },
				);
			});
			await t.test("even in unsafe HTML", async () => {
				await assertAllFailToRender(
					[
						<style _="~">{unsafeContents}</style>,
						<style _="|">{unsafeContents}</style>,
					],
					{ "code": "invalidRawText" },
				)
			});
		}
		await t.test("accepts `</style` followed by quote mark", async () => {
			await assertRenders(
				<style>{"div[data-oops=\"</style\"] {}"}</style>,
				'<style>div[data-oops="</style"] {}</style>\n',
			);
		});
		await t.test("accepts `</style` followed by backslash", async () => {
			await assertRenders(
				<style>{"div[data-oops=\"</style\\3E\"] {}"}</style>,
				'<style>div[data-oops="</style\\3E"] {}</style>\n',
			);
		});
	});
});
