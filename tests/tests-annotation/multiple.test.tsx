import { describe, it }         from "node:test";
import Lux, { _ }               from "luxscript";
import { TestForm }             from "../components/simple-components.tsx";
import { assertAllFailToRender,
         assertAllRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("the `_` directive", () => {
	it("fuses classes if a tuple or space-separated string", async () => {
		await assertAllRender(
			[
				<main _={[".class0", ".class1", ".class2"]} />,
				<main _={["class0",  ".class1", ".class2"]} />,
				<main _={[".class0", "class1",  ".class2"]} />,
				<main _={[".class0", ".class1", "class2"]} />,
				<main _={[".class0 .class1", ".class2"]} />,
				<main _={[".class0", ".class1 .class2"]} />,
				<main _=".class0 .class1 .class2" />,
				<main _=".class0.class1.class2" />,
			],
			'<main class="class0 class1 class2"></main>\n',
		);
	});

	it("nubs classes if a tuple or space-separated string", async () => {
		await assertAllRender(
			[
				<main _={["class", "class"]} />,
				<main _="class class" />,
				<main _=".class.class" />,
				<main _=".class" />,
			],
			'<main class="class"></main>\n',
		);
	});

	it("fuses ID + class if a tuple or space-separated string", async () => {
		await assertAllRender(
			[
				<main _={["#id", ".class0", ".class1"]} />,
				<main _={[".class0", "#id", ".class1"]} />,
				<main _={[".class0", ".class1", "#id"]} />,
				<main _={["#id .class0", ".class1"]} />,
				<main _={[".class0", ".class1 #id"]} />,
				<main _="#id .class0 .class1" />,
				<main _=".class0 .class1 #id" />,
				<main _="#id.class0.class1" />,
				<main _=".class0.class1#id" />,
			],
			'<main id="id" class="class0 class1"></main>\n',
		);
	});

	it("errors on multiple IDs, even from different segments", async () => {
		await assertAllFailToRender(
			[
				<main _={["#id0", "#id1"]} />,
				<main _={[".class", "#id0", "#id1"]} />,
				<main _={["#id0", ".class", "#id1"]} />,
				<main _={["#id0", "#id1", ".class"]} />,
				<main _={[".class #id0", "#id1"]} />,
				<main _={["#id0", ".class #id1"]} />,
				<main _="#id0 #id1" />,
				<main _="#id0#id1" />,
			],
			{ "code": "multipleIds" },
		);
	});

	it("fuses sigils if a tuple or space-separated string", async t => {
		const annotations = [
			"|^>",
			"| ^>",
			"|^ >",
			"| ^ >",
			["| ^", ">"],
			["|", "^ >"],
			["|", "^", ">"],
		] as const;
		for (const annotation of annotations) {
			const description = `annotation ${annotation}`;
			await t.test(description, async () => {
				await assertRenders(
					<_ _="~">
						<b _={annotation} contenteditable>bold</b>
						not bold
					</_>,
					'<b\n' +
					'	contenteditable\n' +
					'>\n' +
					'	bold\n' +
					'</b> not bold\n',
				);
			});
		}
	});

	it("chooses the rightmost sigil in case of conflict", async t => {
		const expected = {
			"~": (
				'<form><input/><input/></form>\n'
			),
			"=": (
				'<form>\n' +
				'	<input/><input/>\n' +
				'</form>\n'
			),
			"|": (
				'<form>\n' +
				'	<input/>\n' +
				'	<input/>\n' +
				'</form>\n'
			),
		} as const;
		await t.test("when ~ and = conflict with |", async () => {
			await assertAllRender(
				[
					<TestForm annotation="~ |" />,
					<TestForm annotation="= |" />,
					<TestForm annotation="~ = |" />,
					<TestForm annotation="= ~ |" />,
					<TestForm annotation={["~", "|"]} />,
					<TestForm annotation={["=", "|"]} />,
					<TestForm annotation={["~", "=", "|"]} />,
					<TestForm annotation={["=", "~", "|"]} />,
				],
				expected["|"],
			);
		});
		await t.test("when = and | conflict with ~", async () => {
			await assertAllRender(
				[
					<TestForm annotation="= ~" />,
					<TestForm annotation="| ~" />,
					<TestForm annotation="= | ~" />,
					<TestForm annotation="| = ~" />,
					<TestForm annotation={["=", "~"]} />,
					<TestForm annotation={["|", "~"]} />,
					<TestForm annotation={["=", "|", "~"]} />,
					<TestForm annotation={["|", "=", "~"]} />,
				],
				expected["~"],
			);
		});
		await t.test("when | and ~ conflict with =", async () => {
			await assertAllRender(
				[
					<TestForm annotation="| =" />,
					<TestForm annotation="~ =" />,
					<TestForm annotation="| ~ =" />,
					<TestForm annotation="~ | =" />,
					<TestForm annotation={["|", "="]} />,
					<TestForm annotation={["~", "="]} />,
					<TestForm annotation={["|", "~", "="]} />,
					<TestForm annotation={["~", "|", "="]} />,
				],
				expected["="],
			);
		});
	});

	it("fuses sigils and non-sigils", async t => {
		await t.test("fuses a class with a sigil", async () => {
			await assertAllRender(
				[
					<ul _="~ class"><li>one item</li></ul>,
					<ul _="class ~"><li>one item</li></ul>,
					<ul _={["~", "class"]}><li>one item</li></ul>,
					<ul _={["class", "~"]}><li>one item</li></ul>,
				],
				'<ul class="class"><li>one item</li></ul>\n',
			);
		});
		await t.test("fuses an ID with a sigil", async () => {
			await assertAllRender(
				[
					<ul _="~ #id"><li>one item</li></ul>,
					<ul _="#id ~"><li>one item</li></ul>,
					<ul _={["~", "#id"]}><li>one item</li></ul>,
					<ul _={["#id", "~"]}><li>one item</li></ul>,
				],
				'<ul id="id"><li>one item</li></ul>\n',
			);
		});
		await t.test("fuses complex annotations", async () => {
			await assertAllRender(
				[
					<ul _="= ~.class0.class1"><li>one item</li></ul>,
					<ul _="=.class0 ~.class1"><li>one item</li></ul>,
					<ul _="=.class0.class1 ~"><li>one item</li></ul>,
					<ul _={["=", "~.class0.class1"]}><li>one item</li></ul>,
					<ul _={["=.class0", "~.class1"]}><li>one item</li></ul>,
					<ul _={["=.class0.class1", "~"]}><li>one item</li></ul>,
				],
				'<ul class="class0 class1"><li>one item</li></ul>\n',
			);
		});
	});

	it("trims whitespace from all its segments", async t => {
		await t.test("trims whitespace from IDs", async () => {
			await assertAllRender(
				[
					<main _="#id" />,
					<main _="   #id   " />,
					<main _={"\t#id\t"} />,
					<main _={"\n#id\n"} />,
					<main _={"\r#id\r"} />,
				],
				'<main id="id"></main>\n',
			);
		});
		await t.test("trims whitespace from classes", async () => {
			await assertAllRender(
				[
					<main _=".class" />,
					<main _="   .class   " />,
					<main _={"\t.class\t"} />,
					<main _={"\n.class\n"} />,
					<main _={"\r.class\r"} />,
				],
				'<main class="class"></main>\n',
			);
		});
		await t.test("trims whitespace from sigils", async () => {
			await assertAllRender(
				[
					<em _="|">block!</em>,
					<em _="   |   ">block!</em>,
					<em _={"\t|\t"}>block!</em>,
					<em _={"\n|\n"}>block!</em>,
					<em _={"\r|\r"}>block!</em>,
				],
				'<em>\n' +
				'	block!\n' +
				'</em>\n',
			);
		});
		await t.test("trims whitespace from multiple segments", async () => {
			await assertAllRender(
				[
					<em _={[".class",     "|"]}>block!</em>,
					<em _={["  .class  ", "|"]}>block!</em>,
					<em _={[".class",     "  |  "]}>block!</em>,
					<em _={["  .class  ", "  |  "]}>block!</em>,
					<em _=".class  |">block!</em>,
					<em _="  .class  |">block!</em>,
					<em _=".class  |  ">block!</em>,
					<em _="  .class  |  ">block!</em>,
				],
				'<em class="class">\n' +
				'	block!\n' +
				'</em>\n',
			);
		});
	});
});
