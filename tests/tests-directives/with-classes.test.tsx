import { describe, it }       from "node:test";
import Lux, { Directives }    from "@lux/luxscript";
import { assertAllRender,
         assertFailsToRender,
         assertRenders }      from "../helpers/asserts.ts";



describe("Directives.withClasses()", () => {
	it("replaces class:list strings completely", async () => {
		await assertRenders(
			<p {...Directives.withClasses(
				{ "class:list": "a b c" },
				"d e f",
			)} />,
			'<p class="d e f"></p>\n',
		);
	});

	it("replaces class:list arrays completely", async () => {
		await assertRenders(
			<p {...Directives.withClasses(
				{ "class:list": ["g", "h", "i"] },
				["g", "h", "j"],
			)} />,
			'<p class="g h j"></p>\n',
		);
	});

	it("replaces class:list objects completely", async () => {
		await assertRenders(
			<p {...Directives.withClasses(
				{ "class:list": { "k": true, "l": false } },
				{ "k": false, "l": true },
			)} />,
			'<p class="l"></p>\n',
		);
	});

	it("replaces class:list values of mixed types", async t => {
		await t.test("replaces strings with arrays", async () => {
			await assertRenders(
				<p {...Directives.withClasses(
					{ "class:list": "m n" },
					["n", "o"],
				)} />,
				'<p class="n o"></p>\n',
			);
		});
		await t.test("replaces arrays with objects", async () => {
			await assertRenders(
				<p {...Directives.withClasses(
					{ "class:list": ["n", "o"] },
					{ "o": true, "p": true },
				)} />,
				'<p class="o p"></p>\n',
			);
		});
		await t.test("replaces objects with strings", async () => {
			await assertRenders(
				<p {...Directives.withClasses(
					{ "class:list": { "o": true, "p": true } },
					"p q",
				)} />,
				'<p class="p q"></p>\n',
			);
		});
	});

	it("replaces empty class:list", async () => {
		await assertAllRender(
			[
				<p {...Directives.withClasses(
					undefined,
					"some-class",
				)} />,
				<p {...Directives.withClasses(
					null,
					"some-class",
				)} />,
				<p {...Directives.withClasses(
					{},
					"some-class",
				)} />,
				<p {...Directives.withClasses(
					{ "class:list": undefined },
					"some-class",
				)} />,
			],
			'<p class="some-class"></p>\n',
		);
	});

	it("replaces class:list with empty", async () => {
		await assertAllRender(
			[
				<p {...Directives.withClasses(
					{ "class:list": "some-class" },
					undefined,
				)} />,
				<p {...Directives.withClasses(
					{ "class:list": "some-class" },
					null,
				)} />,
				<p {...Directives.withClasses(
					{ "class:list": "some-class" },
					"",
				)} />,
				<p {...Directives.withClasses(
					{ "class:list": "some-class" },
					{ "some-class": false },
				)} />,
			],
			'<p></p>\n',
		);
	});

	it("replaces a bad value with a good value, because lazy", async () => {
		const fakePromise: Record<string, never> = Object.create(
			Promise.prototype,
			{},
		);
		await assertFailsToRender(
			<p class:list={fakePromise} />,
			{ "code": "classListWrongType" },
		);
		await assertRenders(
			<p {...Directives.withClasses(
				{ "class:list": fakePromise },
				{ "some-class": true },
			)} />,
			'<p class="some-class"></p>\n',
		);
	});
});


describe("Directives.withClassesPlus()", () => {
	it("merges class:list strings", async () => {
		await assertRenders(
			<p {...Directives.withClassesPlus(
				{ "class:list": "a b c" },
				"d e f",
			)} />,
			'<p class="a b c d e f"></p>\n',
		);
	});

	it("merges class:list arrays", async () => {
		await assertRenders(
			<p {...Directives.withClassesPlus(
				{ "class:list": ["g", "h", "i"] },
				["g", "h", "j"],
			)} />,
			'<p class="g h i j"></p>\n',
		);
	});

	it("merges class:list objects", async () => {
		await assertRenders(
			<p {...Directives.withClassesPlus(
				{ "class:list": { "k": true, "l": false } },
				{ "k": false, "l": true },
			)} />,
			'<p class="k l"></p>\n',
		);
	});

	it("merges class:list values of mixed types", async t => {
		await t.test("merges strings with arrays", async () => {
			await assertRenders(
				<p {...Directives.withClassesPlus(
					{ "class:list": "m n" },
					["n", "o"],
				)} />,
				'<p class="m n o"></p>\n',
			);
		});
		await t.test("merges arrays with objects", async () => {
			await assertRenders(
				<p {...Directives.withClassesPlus(
					{ "class:list": ["n", "o"] },
					{ "o": true, "p": true },
				)} />,
				'<p class="n o p"></p>\n',
			);
		});
		await t.test("merges objects with strings", async () => {
			await assertRenders(
				<p {...Directives.withClassesPlus(
					{ "class:list": { "o": true, "p": true } },
					"p q",
				)} />,
				'<p class="o p q"></p>\n',
			);
		});
	});

	it("keeps the non-empty alternative", async () => {
		await assertAllRender(
			[
				<p {...Directives.withClassesPlus(
					undefined,
					"some-class",
				)} />,
				<p {...Directives.withClassesPlus(
					null,
					"some-class",
				)} />,
				<p {...Directives.withClassesPlus(
					{},
					"some-class",
				)} />,
				<p {...Directives.withClassesPlus(
					{ "class:list": undefined },
					"some-class",
				)} />,
				<p {...Directives.withClassesPlus(
					{ "class:list": "some-class" },
					undefined,
				)} />,
				<p {...Directives.withClassesPlus(
					{ "class:list": "some-class" },
					null,
				)} />,
				<p {...Directives.withClassesPlus(
					{ "class:list": "some-class" },
					"",
				)} />,
				<p {...Directives.withClassesPlus(
					{ "class:list": "some-class" },
					{ "some-class": false },
				)} />,
			],
			'<p class="some-class"></p>\n',
		);
	});
});
