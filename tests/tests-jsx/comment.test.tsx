import { describe, it }         from "node:test";
import Lux, { Comment, unsafe } from "@lux/luxscript";
import { assertAllFailToRender,
         assertAllRender,
         assertFailsToRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("<Comment/>", () => {
	it("correctly renders", async t => {
		await t.test("renders an empty comment", async () => {
			await assertRenders(
				<Comment/>,
				'<!---->\n',
			);
		});
		await t.test("renders a comment with contents", async () => {
			await assertRenders(
				<Comment>this is a test</Comment>,
				'<!--this is a test-->\n',
			);
		});
	});

	it("correctly renders with layout directives", async t => {
		await t.test("comment with ~", async () => {
			await assertRenders(
				<Comment _="~">{"test"}{"ing"}</Comment>,
				'<!--testing-->\n',
			);
		});
		await t.test("comment with =", async () => {
			await assertRenders(
				<Comment _="=">{"test"}{"ing"}</Comment>,
				'<!--\n' +
				'	testing\n' +
				'-->\n',
			);
		});
		await t.test("comment with |", async () => {
			await assertRenders(
				<Comment _="|">{"test"}{"ing"}</Comment>,
				'<!--\n' +
				'	test\n' +
				'	ing\n' +
				'-->\n',
			);
		});
		await t.test("comment with <>", async () => {
			await assertAllRender(
				[
					<code _="~"><Comment _="<"></Comment> </code>,
					<code _="~"> <Comment _=">"></Comment></code>,
					<code _="~"><Comment _="<>"></Comment></code>,
				],
				'<code> <!----> </code>\n',
			);
		});
		await t.test("comment with {}", async () => {
			await assertAllRender(
				[
					<Comment _="{">this has space! </Comment>,
					<Comment _="}"> this has space!</Comment>,
					<Comment _="{}">this has space!</Comment>,
				],
				'<!-- this has space! -->\n',
			);
		});
		await t.test("comment with $", async () => {
			await assertRenders(
				<pre _="=">
					<Comment/>
					<Comment _="$" />
					<Comment/>
				</pre>,
				'<pre>\n' +
				'	<!----><!---->\n' +
				'	<!---->\n' +
				'</pre>\n',
			);
		});
	});

	it("ignores all attributes and non-layout directives", async t => {
		await t.test("ignores all attributes", async () => {
			await assertAllRender(
				[
					<Comment/>,
					// @ts-expect-error
					<Comment id="nothing" />,
					// @ts-expect-error
					<Comment class="nothing" />,
					<Comment $$="nothing" />,
					// @ts-expect-error
					<Comment disabled />,
					// @ts-expect-error
					<Comment href="#" src="/bogus.txt" />,
				],
				'<!---->\n',
			);
		});
		await t.test("ignores names set on _", async () => {
			await assertAllRender(
				[
					<Comment/>,
					<Comment _="#id" />,
					<Comment _=".class" />,
					<Comment _=".class0.class1" />,
					<Comment _="#id.class" />,
					<Comment _=".class#id" />,
				],
				'<!---->\n',
			);
		});
		await t.test("ignores class:list", async () => {
			await assertAllRender(
				[
					<Comment/>,
					<Comment class:list="nothing" />,
					<Comment class:list={["nothing"]} />,
					<Comment class:list={{ "nothing": true }} />,
				],
				'<!---->\n',
			);
		});
		await t.test("ignores style:set", async () => {
			await assertAllRender(
				[
					<Comment/>,
					<Comment style:set={{ "color": "red" }} />,
				],
				'<!---->\n',
			);
		});
	});

	it("ignores the name part of _ but respects layouts", async t => {
		await t.test("comment with ~", async () => {
			await assertAllRender(
				[
					<Comment _="~">
						{"test"}
						{"ing"}
					</Comment>,
					<Comment _="~.class#id">
						{"test"}
						{"ing"}
					</Comment>,
					<Comment _=".class#id~">
						{"test"}
						{"ing"}
					</Comment>,
				],
				'<!--testing-->\n',
			);
		});
		await t.test("fragment with |", async () => {
			await assertAllRender(
				[
					<Comment _="|">
						{"test"}
						{"ing"}
					</Comment>,
					<Comment _="|.class#id">
						{"test"}
						{"ing"}
					</Comment>,
					<Comment _=".class#id|">
						{"test"}
						{"ing"}
					</Comment>,
				],
				'<!--\n' +
				'	test\n' +
				'	ing\n' +
				'-->\n',
			);
		});
	});

	it("correctly tests comment validity", async t => {
		const validInlineCommentContents = [
			["test"],
			["-- >"],
			["<!- "],
			["My favourite operators are > and <!"],
		] as const;
		const validBlockButNotInlineCommentContents = [
			["> is a far superior operator to <"],
			["-> is an arrow"],
			["here are my three favourite characters: <!-"],
			["--", ">"],
			["<!", "--"],
		] as const;
		const invalidBlockCommentContents = [
			["HTML comments start with <!-- and..."],
			["...they end with -->, of course"],
			["they *don't* end with --!>, mind you"],
		] as const;
		const validBlockCommentContents = [
			...validInlineCommentContents,
			...validBlockButNotInlineCommentContents,
		] as const;
		const invalidInlineCommentContents = [
			...validBlockButNotInlineCommentContents,
			...invalidBlockCommentContents,
		] as const;
		for (const contents of validInlineCommentContents) {
			const stringContents = JSON.stringify(contents);
			const description = `accepts inline ${stringContents}`;
			const expected = `<!--${contents.join("")}-->\n`;
			await t.test(description, async () => {
				await assertRenders(
					<Comment _="~">{[...contents]}</Comment>,
					expected,
				);
			});
		}
		for (const contents of validBlockCommentContents) {
			const stringContents = JSON.stringify(contents);
			const description = `accepts block ${stringContents}`;
			const expected = (
				'<!--\n' + contents.map(it => (
					`	${it}\n`
				)).join("") + '-->\n'
			);
			await t.test(description, async () => {
				await assertRenders(
					<Comment _="|">{[...contents]}</Comment>,
					expected,
				);
			});
		}
		for (const contents of invalidInlineCommentContents) {
			const stringContents = JSON.stringify(contents);
			const unsafeContents = unsafe(html => contents.map(html));
			const description = `rejects inline ${stringContents}`;
			await t.test(description, async () => {
				await assertFailsToRender(
					<Comment _="~">{[...contents]}</Comment>,
					{ "code": "invalidComment" },
				);
			});
			await t.test("even in unsafe HTML", async () => {
				await assertFailsToRender(
					<Comment _="~">{unsafeContents}</Comment>,
					{ "code": "invalidComment" },
				);
			});
		}
		for (const contents of invalidBlockCommentContents) {
			const stringContents = JSON.stringify(contents);
			const unsafeContents = unsafe(html => contents.map(html));
			const description = `rejects block ${stringContents}`;
			await t.test(description, async () => {
				await assertFailsToRender(
					<Comment _="|">{[...contents]}</Comment>,
					{ "code": "invalidComment" },
				);
			});
			await t.test("even in unsafe HTML", async () => {
				await assertFailsToRender(
					<Comment _="|">{unsafeContents}</Comment>,
					{ "code": "invalidComment" },
				);
			});
		}
	});

	it("scrutinizes children correctly", async t => {
		await t.test("rejects non-primitive children", async () => {
			await assertAllFailToRender(
				[
					// @ts-expect-error
					<Comment><></></Comment>,
					// @ts-expect-error
					<Comment><p>hi!</p></Comment>,
					// @ts-expect-error
					<Comment><Comment/></Comment>,
				],
				{ "code": "nonPrimitiveChildrenInComment" },
			);
		});
		await t.test("accepts primitive children", async () => {
			await assertRenders(
				<Comment _="~">
					{undefined}
					{null}
					{false}
					{true}
					{"hi "}
					{20}
					{26n}
					{unsafe(html => html("!"))}
				</Comment>,
				'<!--hi 2026!-->\n',
			);
		});
	});
});
