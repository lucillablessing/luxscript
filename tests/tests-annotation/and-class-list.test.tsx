import { describe, it }  from "node:test";
import Lux               from "@lux/luxscript";
import { assertRenders } from "../helpers/asserts.ts";



describe("the `_` and `class:list` directives", () => {
	it("can both add classes to an element", async t => {
		const annotations = [
			"",
			"anno",
			"anno0.anno1",
		] as const;
		const classLists = [
			"",
			"list",
			"list0 list1",
		] as const;
		for (const annotation of annotations) {
			for (const classList of classLists) {
				const description = (
					`adds annotation "${annotation}" ` +
					`to class list "${classList}"`
				);
				const expectedClass = [
					...annotation.split("."),
					...classList.split(" "),
				].filter(it => it !== "").join(" ");
				const expected = (
					expectedClass === "" ?
					'<h1></h1>\n' :
					`<h1 class="${expectedClass}"></h1>\n`
				);
				await t.test(description, async () => {
					await assertRenders(
						<h1 _={annotation} class:list={classList}></h1>,
						expected,
					);
				});
			}
		}
	});

	it("don't override each other, but merge", async () => {
		await assertRenders(
			<h1 _=".class" class:list={{ "class": false }}></h1>,
			'<h1 class="class"></h1>\n',
		);
	});

	it("supports placeholders on both `_` and `class:list`", async t => {
		await t.test("placeholders on `_`", async () => {
			await assertRenders(
				<h1 _=".*"></h1>,
				'<h1 class="h1"></h1>\n',
			);
		});
		await t.test("placeholders on `class:list`", async () => {
			await assertRenders(
				<h1 class:list="*"></h1>,
				'<h1 class="h1"></h1>\n',
			);
		});
	});

	it("are both ignored when the `class` attribute is set", async () => {
		await assertRenders(
			<h1 _=".class0" class:list="class1" class="class2"></h1>,
			'<h1 class="class2"></h1>\n',
		);
	});
});
