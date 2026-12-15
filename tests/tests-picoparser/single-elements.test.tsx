import { describe, it }         from "node:test";
import Lux                      from "@lux/luxscript";
import { AnotherTextComponent,
         TextComponent }        from "../components/components.tsx";
import { Picoparsed }           from "../components/picoparser.tsx";
import { assertAllFailToRender,
         assertFailsToRender,
         assertRenders }        from "../helpers/asserts.ts";
import { b, br, h1, i, myH1 }   from "../helpers/forwards.ts";



describe("Picoparser", () => {
	it("can parse a single element", async t => {
		await t.test("single outest element", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i>hello there!</i>'}
				</Picoparsed>,
				'<i>hello there!</i>\n',
			);
		});
		await t.test("single empty element", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>{'<i></i>'}</Picoparsed>,
				'<i></i>\n',
			);
		});
		await t.test("single ‘void’ element", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>{'<i/>'}</Picoparsed>,
				'<i></i>\n',
			);
		});
		await t.test("true void element", async () => {
			await assertRenders(
				<Picoparsed from={{ br }}>{'<br/>'}</Picoparsed>,
				'<br/>\n',
			);
		});
		await t.test("true void element shown as empty", async () => {
			await assertRenders(
				<Picoparsed from={{ br }}>{'<br></br>'}</Picoparsed>,
				'<br/>\n',
			);
		});
		await t.test("element with space after name", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i >hello there!</i >'}
				</Picoparsed>,
				'<i>hello there!</i>\n',
			);
		});
		await t.test("‘void’ element with space after name", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>{'<i />'}</Picoparsed>,
				'<i></i>\n',
			);
		});
		await t.test("element with multiple spaces", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i\t\t\n>hello there!</i    \r\n>'}
				</Picoparsed>,
				'<i>hello there!</i>\n',
			);
		});
		await t.test("‘void’ element with multiple spaces", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i  \t\n\r/>'}
				</Picoparsed>,
				'<i></i>\n',
			);
		});
	});

	it("can parse a single, custom-named element", async t => {
		await t.test("single outest element with custom name", async () => {
			await assertRenders(
				<Picoparsed from={{ "Idiomatic": i }}>
					{'<Idiomatic>hello there!</Idiomatic>'}
				</Picoparsed>,
				'<i>hello there!</i>\n',
			);
		});
		await t.test("‘void’ element with custom name", async () => {
			await assertRenders(
				<Picoparsed from={{ "Idiomatic": i }}>
					{'<Idiomatic/>'}
				</Picoparsed>,
				'<i></i>\n',
			);
		});
		await t.test("true void element with custom name", async () => {
			await assertRenders(
				<Picoparsed from={{ "Newline": br }}>
					{'<Newline/>'}
				</Picoparsed>,
				'<br/>\n',
			);
		});
		await t.test("‘non-void’ element with custom name", async () => {
			await assertRenders(
				<Picoparsed from={{ "Newline": br }}>
					{'<Newline></Newline>'}
				</Picoparsed>,
				'<br/>\n',
			);
		});
		await t.test("name starting with an underscore", async () => {
			await assertRenders(
				<Picoparsed from={{ "_i": i }}>
					{'<_i>hi there!</_i>'}
				</Picoparsed>,
				'<i>hi there!</i>\n',
			);
		});
		await t.test("name containing digits", async () => {
			await assertRenders(
				<Picoparsed from={{ h1 }}>
					{'<h1>Title of my awesome page</h1>'}
				</Picoparsed>,
				'<h1>Title of my awesome page</h1>\n',
			);
		});
		await t.test("name containing hyphens", async () => {
			await assertRenders(
				<Picoparsed from={{ "my-h1": myH1 }}>
					{'<my-h1>Title of my awesome page</my-h1>'}
				</Picoparsed>,
				'<my-h1>Title of my awesome page</my-h1>\n',
			);
		});
	});

	it("can parse custom components", async t => {
		await t.test("<TextComponent/>", async () => {
			await assertRenders(
				<Picoparsed from={{ TextComponent }}>
					{'<TextComponent>Picoparser!</>'}
				</Picoparsed>,
				'hello from TextComponent and Picoparser!\n',
			);
		});
		await t.test("<AnotherTextComponent/>", async () => {
			await assertRenders(
				<Picoparsed from={{ AnotherTextComponent }}>
					{'<AnotherTextComponent>Picoparser</>'}
				</Picoparsed>,
				'hello from AnotherTextComponent and ' +
				'Picoparser and also ' +
				'hello from TextComponent and nothing!\n',
			);
		});
	});

	it("supports eliding tag names", async t => {
		await t.test("elided ending tag name", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i>hello there, from implicit end!</>'}
				</Picoparsed>,
				'<i>hello there, from implicit end!</i>\n',
			);
		});
		await t.test("elided starting tag name", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<>hello there, from implicit start!</i>'}
				</Picoparsed>,
				'<i>hello there, from implicit start!</i>\n',
			);
		});
		await t.test("both elided; makes a fragment", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<>no node to see here!</>'}
				</Picoparsed>,
				'no node to see here!\n',
			);
		});
	});

	it("fails to parse an unrecognized element", async t => {
		await t.test("no element provided", async () => {
			await assertFailsToRender(
				<Picoparsed>{'<i></i>'}</Picoparsed>,
				{ "code": "picoparserDidntFindTag" },
			);
		});
		await t.test("element is there, but named wrong", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ "wrong": i }}>{'<i></i>'}</Picoparsed>,
				{ "code": "picoparserDidntFindTag" },
			);
		});
	});

	it("fails to parse malformed input", async t => {
		await t.test("unclosed starting tag", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed from={{ i }}>{'<i>'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'<i>hi!'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'outside<i>'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'out<i>in'}</Picoparsed>,
				],
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("unopened ending tag", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed from={{ i }}>{'</i>'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'hi!</i>'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'</i>outside'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'in</i>out'}</Picoparsed>,
				],
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("unfinished ending tag", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed from={{ i }}>{'<i>closed?</'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'<i>no?</i'}</Picoparsed>,
					<Picoparsed from={{ i }}>{'<i>bad</i '}</Picoparsed>,
				],
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("unfinished void tag", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed from={{ br }}>{'<br/'}</Picoparsed>,
					<Picoparsed from={{ br }}>{'<br/ '}</Picoparsed>,
				],
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("unmatched tags", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed from={{ b, i }}>
						{'<i>whoa, something\'s wrong</b>'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'<b>something\'s wrong again</i>'}
					</Picoparsed>,
				],
				{ "code": "picoparserInconsistentName" },
			);
		});
		await t.test("no trailing slash on void element", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ br }}>{'<br>'}</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("trailing slash on non-void element", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ i }}>{'<i/>what?</i>'}</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
	});
});
