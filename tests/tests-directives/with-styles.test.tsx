import { describe, it }       from "node:test";
import Lux, { Directives }    from "@lux/luxscript";
import { assertAllRender,
         assertFailsToRender,
         assertRenders }      from "../helpers/asserts.ts";



describe("Directives.withStyles()", () => {
	it("replaces style:set objects completely", async () => {
		await assertRenders(
			<p {...Directives.withStyles(
				{ "style:set": { "color": "red" } },
				{ "display": "none" },
			)} />,
			'<p style="display: none"></p>\n',
		);
	});

	it("replaces empty style:set", async () => {
		await assertAllRender(
			[
				<p {...Directives.withStyles(
					undefined,
					{ "color": "pink" },
				)} />,
				<p {...Directives.withStyles(
					null,
					{ "color": "pink" },
				)} />,
				<p {...Directives.withStyles(
					{},
					{ "color": "pink" },
				)} />,
				<p {...Directives.withStyles(
					{ "style:set": undefined },
					{ "color": "pink" },
				)} />,
			],
			'<p style="color: pink"></p>\n',
		);
	});

	it("replaces style:set with empty", async () => {
		await assertAllRender(
			[
				<p {...Directives.withStyles(
					{ "style:set": { "color": "pink" } },
					undefined,
				)} />,
				<p {...Directives.withStyles(
					{ "style:set": { "color": "pink" } },
					null,
				)} />,
				<p {...Directives.withStyles(
					{ "style:set": { "color": "pink" } },
					{},
				)} />,
				<p {...Directives.withStyles(
					{ "style:set": { "color": "pink" } },
					{ "color": false },
				)} />,
			],
			'<p></p>\n',
		);
	});

	it("replaces a bad value with a good value, because lazy", async () => {
		const symbol = Symbol();
		await assertFailsToRender(
			<p style:set={symbol} />,
			{ "code": "styleSetWrongType" },
		);
		await assertRenders(
			<p {...Directives.withStyles(
				// @ts-expect-error
				{ "style:set": symbol },
				{ "color": "red" },
			)} />,
			'<p style="color: red"></p>\n',
		);
	});
});


describe("Directives.withStylesPlus()", () => {
	it("merges style:set objects", async () => {
		await assertRenders(
			<p {...Directives.withStylesPlus(
				{ "style:set": { "color": "red" } },
				{ "display": "none" },
			)} />,
			'<p style="color: red; display: none"></p>\n',
		);
	});

	it("makes the rightmost argument take priority", async () => {
		await assertRenders(
			<p {...Directives.withStylesPlus(
				{ "style:set": { "color": "pink", "display": "none" } },
				{ "color": "red" },
			)} />,
			'<p style="color: red; display: none"></p>\n',
		);
	});

	it("keeps the non-empty alternative", async () => {
		await assertAllRender(
			[
				<p {...Directives.withStylesPlus(
					undefined,
					{ "color": "pink" },
				)} />,
				<p {...Directives.withStylesPlus(
					null,
					{ "color": "pink" },
				)} />,
				<p {...Directives.withStylesPlus(
					{},
					{ "color": "pink" },
				)} />,
				<p {...Directives.withStylesPlus(
					{ "style:set": undefined },
					{ "color": "pink" },
				)} />,
				<p {...Directives.withStylesPlus(
					{ "style:set": { "color": "pink" } },
					undefined,
				)} />,
				<p {...Directives.withStylesPlus(
					{ "style:set": { "color": "pink" } },
					null,
				)} />,
				<p {...Directives.withStylesPlus(
					{ "style:set": { "color": "pink" } },
					{},
				)} />,
			],
			'<p style="color: pink"></p>\n',
		);
	});
});
