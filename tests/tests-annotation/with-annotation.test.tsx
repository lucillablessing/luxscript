import { describe, it }       from "node:test";
import Lux, { Directives }    from "@lux/luxscript";
import { assertAllRender,
         assertFailsToRender,
         assertRenders }      from "../helpers/asserts.ts";



describe("Directives.withAnnotation()", () => {
	it("replaces _ completely", async () => {
		await assertRenders(
			<p {...Directives.withAnnotation(
				{ "_": ".klass" },
				".class",
			)} />,
			'<p class="class"></p>\n',
		);
	});

	it("replaces empty _", async () => {
		await assertAllRender(
			[
				<p {...Directives.withAnnotation(
					undefined,
					".class",
				)} />,
				<p {...Directives.withAnnotation(
					null,
					".class",
				)} />,
				<p {...Directives.withAnnotation(
					{},
					".class",
				)} />,
				<p {...Directives.withAnnotation(
					{ "_": undefined },
					".class",
				)} />,
			],
			'<p class="class"></p>\n',
		);
	});

	it("replaces _ with empty", async () => {
		await assertAllRender(
			[
				<p {...Directives.withAnnotation(
					{ "_": ".klass" },
					undefined,
				)} />,
				<p {...Directives.withAnnotation(
					{ "_": ".klass" },
					null,
				)} />,
				<p {...Directives.withAnnotation(
					{ "_": ".klass" },
					false,
				)} />,
				<p {...Directives.withAnnotation(
					{ "_": ".klass" },
					"",
				)} />,
			],
			'<p></p>\n',
		);
	});

	it("replaces a bad value with a good value, because lazy", async () => {
		const symbol = Symbol();
		await assertFailsToRender(
			<p _={symbol} />,
			{ "code": "annotationWrongType" },
		);
		await assertRenders(
			<p {...Directives.withAnnotation(
				// @ts-expect-error
				{ "_": symbol },
				".class",
			)} />,
			'<p class="class"></p>\n',
		);
	});
});


describe("Directives.withAnnotationPlus()", () => {
	it("merges _ values", async t => {
		await t.test("merges names with names", async () => {
			await assertRenders(
				<p {...Directives.withAnnotationPlus(
					{ "_": ".class0.class1" },
					".class2.class3",
				)}>hi!</p>,
				'<p class="class0 class1 class2 class3">hi!</p>\n',
			);
		});
		await t.test("merges names with sigils", async () => {
			await assertRenders(
				<p {...Directives.withAnnotationPlus(
					{ "_": ".class0.class1" },
					"|",
				)}>hi!</p>,
				'<p class="class0 class1">\n' +
				'	hi!\n' +
				'</p>\n',
			);
		});
		await t.test("merges sigils with names", async () => {
			await assertRenders(
				<p {...Directives.withAnnotationPlus(
					{ "_": "|" },
					".class2.class3",
				)}>hi!</p>,
				'<p class="class2 class3">\n' +
				'	hi!\n' +
				'</p>\n',
			);
		});
		await t.test("merges sigils with sigils", async () => {
			await assertRenders(
				<p class="class" {...Directives.withAnnotationPlus(
					{ "_": "|" },
					"^",
				)}>hi!</p>,
				'<p\n' +
				'	class="class"\n' +
				'>\n' +
				'	hi!\n' +
				'</p>\n',
			);
		});
	});

	it("makes the rightmost argument take priority", async () => {
		await assertRenders(
			<p {...Directives.withAnnotationPlus(
				{ "_": "~.class" },
				"|",
			)}>hi!</p>,
			'<p class="class">\n' +
			'	hi!\n' +
			'</p>\n',
		);
	});

	it("keeps the non-empty alternative", async () => {
		await assertAllRender(
			[
				<p {...Directives.withAnnotationPlus(
					undefined,
					".class",
				)} />,
				<p {...Directives.withAnnotationPlus(
					null,
					".class",
				)} />,
				<p {...Directives.withAnnotationPlus(
					{},
					".class",
				)} />,
				<p {...Directives.withAnnotationPlus(
					{ "_": undefined },
					".class",
				)} />,
				<p {...Directives.withAnnotationPlus(
					{ "_": ".class" },
					undefined,
				)} />,
				<p {...Directives.withAnnotationPlus(
					{ "_": ".class" },
					null,
				)} />,
				<p {...Directives.withAnnotationPlus(
					{ "_": ".class" },
					false,
				)} />,
				<p {...Directives.withAnnotationPlus(
					{ "_": ".class" },
					"",
				)} />,
			],
			'<p class="class"></p>\n',
		);
	});
});
