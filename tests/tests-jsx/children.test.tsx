import { describe, it }          from "node:test";
import Lux, { _ }                from "luxscript";
import { TestComponent,
         TestErrorComponent,
         TestThrowingComponent } from "../components/simple-components.tsx";
import { assertAllFailToRender,
         assertAllRender,
         assertFailsToRender,
         assertRenders }         from "../helpers/asserts.ts";



describe("luxscript rendering", () => {
	it("skips nullish and boolean children", async () => {
		await assertRenders(
			<p _="|">
				this is a paragraph with a bunch of
				{undefined}
				{null}
				{false}
				{true}
				junk in it
			</p>,
			'<p>\n' +
			'	this is a paragraph with a bunch of\n' +
			'	junk in it\n' +
			'</p>\n',
		);
	});

	it("skips empty strings as children", async () => {
		await assertRenders(
			<p _="|">
				this does not have four blank
				{""}
				{""}
				{""}
				{""}
				lines
			</p>,
			'<p>\n' +
			'	this does not have four blank\n' +
			'	lines\n' +
			'</p>\n',
		);
	});

	it("does make empty lines with the $ sigil", async t => {
		await t.test("makes one empty line in |", async () => {
			await assertRenders(
				<p _="|">
					this does have one blank
					<_ _="$" />
					line
				</p>,
				'<p>\n' +
				'	this does have one blank\n' +
				'\n' +
				'	line\n' +
				'</p>\n',
			);
		});
		await t.test("makes two empty lines in |", async () => {
			await assertRenders(
				<p _="|">
					this does have two blank
					{""}
					<_ _="$" />
					{""}
					<_ _="$" />
					{""}
					{""}
					lines
				</p>,
				'<p>\n' +
				'	this does have two blank\n' +
				'\n' +
				'\n' +
				'	lines\n' +
				'</p>\n',
			);
		});
		await t.test("makes one empty line in ~", async () => {
			await assertRenders(
				<p _="~">
					this does have one blank
					<_ _="$" />
					<_ _="$" />
					line
				</p>,
				'<p>this does have one blank\n' +
				'\n' +
				'line</p>\n',
			);
		});
		await t.test("makes two empty lines in ~", async () => {
			await assertRenders(
				<p _="~">
					this does have two blank
					{""}
					<_ _="$" />
					{""}
					<_ _="$" />
					<_ _="$" />
					{""}
					{""}
					lines
				</p>,
				'<p>this does have two blank\n' +
				'\n' +
				'\n' +
				'lines</p>\n',
			);
		});
	});

	it("renders number and bigint children into strings", async () => {
		await assertAllRender(
			[
				<i _="~">0x10000 is {0x10000} in hexadecimal</i>,
				<i _="~">0x10000 is {0x10000n} in hexadecimal</i>,
			],
			'<i>0x10000 is 65536 in hexadecimal</i>\n',
		);
	});

	it("errors when passed a function as child", async () => {
		await assertFailsToRender(
			<main>
				{TestComponent}
			</main>,
			{ "code": "functionOutsideVirtualChildren" },
		);
		await assertRenders(
			<main>
				<TestComponent/>
			</main>,
			'<main>\n' +
			'	<div></div>\n' +
			'</main>\n',
		);
	});

	it("errors when passed an invalid type as child", async () => {
		await assertAllFailToRender(
			[
				<main>{Symbol()}</main>,
				<main>{{}}</main>,
				<main>{new Set()}</main>,
				<main>{{ "type": "nonexistent" }}</main>
			],
			{ "code": "traversedChildWrongType" },
		);
	});

	it("collapses arrays in children", async t => {
		await t.test("collapses an array", async () => {
			await assertRenders(
				<output>{[100, "%"]}</output>,
				'<output>100%</output>\n',
			);
		});
		await t.test("collapses multiple arrays", async () => {
			await assertRenders(
				<output>
					{[0, "%"]}-{[100, "%"]}
				</output>,
				'<output>0%-100%</output>\n',
			);
		});
		await t.test("skips empty arrays", async () => {
			await assertRenders(
				<p _="|">
					this also does not have four empty
					{[]}
					{[]}
					{[]}
					{[]}
					lines
				</p>,
				'<p>\n' +
				'	this also does not have four empty\n' +
				'	lines\n' +
				'</p>\n',
			);
		});
		await t.test("collapses a nested array", async () => {
			await assertRenders(
				<output>
					{[[0, "%"], "-", [100, "%"]]}
				</output>,
				'<output>0%-100%</output>\n',
			);
		});
		await t.test("collapses a very nested array", async () => {
			await assertRenders(
				<output>
					{[[[[[0], 1], 2], 3], 4]}
				</output>,
				'<output>01234</output>\n',
			);
		});
	});

	it("collapses arrays and promises in children", async t => {
		await t.test("collapses a promise", async () => {
			await assertRenders(
				<output>{Promise.resolve("100%")}</output>,
				'<output>100%</output>\n',
			);
		});
		await t.test("collapses a nested promise", async () => {
			await assertRenders(
				<output>{Promise.resolve(Promise.resolve("100%"))}</output>,
				'<output>100%</output>\n',
			);
		});
		await t.test("collapses a promise of an array", async () => {
			await assertRenders(
				<output>{Promise.resolve([100, "%"])}</output>,
				'<output>100%</output>\n',
			);
		});
		await t.test("collapses an array of promises", async () => {
			await assertAllRender(
				[
					<output>{[
						Promise.resolve(100),
						"%",
					]}</output>,
					<output>{[
						100,
						Promise.resolve("%"),
					]}</output>,
					<output>{[
						Promise.resolve(100),
						Promise.resolve("%"),
					]}</output>,
				],
				'<output>100%</output>\n',
			);
		});
		await t.test("collapses a pile of arrays and promises", async () => {
			await assertRenders(
				<output>{[
					0,
					Promise.resolve([
						1,
						Promise.resolve([
							2,
							[3, Promise.resolve(4)],
						]),
					]),
				]}</output>,
				'<output>01234</output>\n',
			);
		});
	});

	it("fails on rejected promises in children", async t => {
		await t.test("fails on a single rejected promise", async () => {
			const symbol = Symbol();
			await assertFailsToRender(
				<main>{Promise.reject(symbol)}</main>,
				it => it === symbol,
			);
		});
		await t.test("fails when just one promise rejects", async () => {
			await assertFailsToRender(
				<main>
					{Promise.resolve("I'm")}
					{Promise.reject("responsible")}
					{Promise.resolve("for")}
					{Promise.resolve("the")}
					{Promise.resolve("stack")}
					{Promise.resolve("collapsing")}
				</main>,
				it => it === "responsible",
			);
		});
		await t.test("fails with the first rejected promise", async () => {
			await assertFailsToRender(
				<main>
					{Promise.resolve("I'm")}
					{Promise.reject("responsible")}
					{Promise.reject("for")}
					{Promise.reject("the")}
					{Promise.reject("stack")}
					{Promise.reject("collapsing")}
				</main>,
				it => it === "responsible",
			);
		});
		await t.test("fails with a deeply nested promise", async () => {
			await assertFailsToRender(
				<output>{[
					0,
					Promise.resolve([
						1,
						Promise.resolve([
							2,
							[3, Promise.reject(4)],
						]),
					]),
				]}</output>,
				it => it === 4,
			);
		});
		await t.test("fails with a failing component", async () => {
			await assertFailsToRender(
				<output><TestErrorComponent/></output>,
				it => it === "error",
			);
		});
		await t.test("fails with a throwing component", async () => {
			await assertFailsToRender(
				<output><TestThrowingComponent/></output>,
				it => it === "error",
			);
		});
	});
});
