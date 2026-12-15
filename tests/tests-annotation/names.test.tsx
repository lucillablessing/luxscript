import { describe, it }         from "node:test";
import Lux                      from "@lux/luxscript";
import { assertAllFailToRender,
         assertAllRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("the `_` directive", () => {
	it("can add IDs to elements", async () => {
		await assertRenders(
			<main _="#main-content" />,
			'<main id="main-content"></main>\n',
		);
	});

	it("fails to add multiple IDs to elements", async () => {
		await assertAllFailToRender(
			[
				<main _="#main-content#another-id" />,
				<main _="#main-content#another-id#yet-another-id" />,
			],
			{ "code": "multipleIds" },
		);
	});

	it("is ignored if `id` attribute is present", async () => {
		await assertRenders(
			<main id="  content-main  " _="#main-content" />,
			'<main id="  content-main  "></main>\n',
		);
	});

	it("can add classes to elements", async t => {
		await t.test("can add one class to elements", async () => {
			await assertAllRender(
				[
					<main _=".content-block" />,
					<main _="content-block" />,
				],
				'<main class="content-block"></main>\n',
			);
		});
		await t.test("can add multiple classes to elements", async () => {
			await assertAllRender(
				[
					<main _=".content-block.other-class" />,
					<main _="content-block.other-class" />,
				],
				'<main class="content-block other-class"></main>\n',
			);
		});
		await t.test("nubs and sorts classes", async () => {
			await assertAllRender(
				[
					<main _="class0.class1.class2" />,
					<main _="class2.class1.class0" />,
					<main _="class1.class1.class2.class0" />,
					<main _="class2.class0.class0.class1" />,
					<main _="class0.class2.class1.class1.class0.class2" />,
				],
				'<main class="class0 class1 class2"></main>\n',
			);
		});
	});

	it("is ignored if `class` attribute is present", async () => {
		await assertRenders(
			<main class="  content  " _=".main-content" />,
			'<main class="  content  "></main>\n',
		);
	});

	it("can add ids and classes to elements at the same time", async t => {
		await t.test("works regardless of id position", async () => {
			await assertAllRender(
				[
					<main _="#main-content.class0.class1" />,
					<main _=".class0#main-content.class1" />,
					<main _=".class0.class1#main-content" />,
				],
				'<main id="main-content" class="class0 class1"></main>\n',
			);
		});
		await t.test("fails with multiple IDs", async () => {
			await assertAllFailToRender(
				[
					<main _="#main-content.class0#another-id" />,
					<main _=".class0#main-content#another-id" />,
					<main _="#main-content#another-id.class0" />,
				],
				{ "code": "multipleIds" },
			);
		});
	});
});
