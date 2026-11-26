import { describe, it }         from "node:test";
import Lux                      from "luxscript";
import { Picoparsed }           from "../components/picoparsed.tsx";
import { assertAllFailToRender,
         assertAllRender,
         assertFailsToRender,
         assertRenders }        from "../helpers/asserts.ts";
import { b, i, input, p }       from "../helpers/forwards.ts";



describe("Picoparser", () => {
	it("can parse a single boolean attribute", async t => {
		await t.test("simple alphanumeric name", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input disabled />'}
				</Picoparsed>,
				'<input disabled="" />\n',
			);
		});
		await t.test("name starting with an underscore", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input _cursedAttribute />'}
				</Picoparsed>,
				'<input _cursedAttribute="" />\n',
			);
		});
		await t.test("name containing a digit", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input weird0 />'}
				</Picoparsed>,
				'<input weird0="" />\n',
			);
		});
		await t.test("name containing a hyphen", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input weirder-still />'}
				</Picoparsed>,
				'<input weirder-still="" />\n',
			);
		});
	});

	it("can parse a single full attribute", async t => {
		await t.test("simple alphanumeric name", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input type="text" />'}
				</Picoparsed>,
				'<input type="text" />\n',
			);
		});
		await t.test("name starting with an underscore", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input _cursedAttribute="yes" />'}
				</Picoparsed>,
				'<input _cursedAttribute="yes" />\n',
			);
		});
		await t.test("name containing a digit", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input weird0="you betcha" />'}
				</Picoparsed>,
				'<input weird0="you betcha" />\n',
			);
		});
		await t.test("name containing a hyphen", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input weirder-still="no slowin\' down" />'}
				</Picoparsed>,
				'<input weirder-still="no slowin\' down" />\n',
			);
		});
	});

	it("can parse multiple attributes", async t => {
		await t.test("boolean and boolean", async () => {
			await assertAllRender(
				[
					<Picoparsed from={{ input }}>
						{'<input disabled required />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input required disabled />'}
					</Picoparsed>,
				],
				'<input disabled="" required="" />\n',
			);
		});
		await t.test("boolean and full", async () => {
			await assertAllRender(
				[
					<Picoparsed from={{ input }}>
						{'<input disabled type="text" />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input type="text" disabled />'}
					</Picoparsed>,
				],
				'<input disabled="" type="text" />\n',
			);
		});
		await t.test("full and full", async () => {
			await assertAllRender(
				[
					<Picoparsed from={{ input }}>
						{'<input maxlength="20" type="text" />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input type="text" maxlength="20" />'}
					</Picoparsed>,
				],
				'<input maxlength="20" type="text" />\n',
			);
		});
		await t.test("multiple spaces", async () => {
			await assertAllRender(
				[
					<Picoparsed from={{ input }}>
						{'<input maxlength="20" type="text" />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input maxlength="20"\ntype="text" />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input\n\tmaxlength="20"\n\ttype="text"\n/>'}
					</Picoparsed>,
				],
				'<input maxlength="20" type="text" />\n',
			);
		});
	});

	it("can parse attributes with weird values", async t => {
		await t.test("empty string", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input disabled="" />'}
				</Picoparsed>,
				'<input disabled="" />\n',
			);
		});
		await t.test("wild text", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input placeholder="\x00\x11\x12\x13\x14" />'}
				</Picoparsed>,
				'<input placeholder="\x00\x11\x12\x13\x14" />\n',
			);
		});
		await t.test("multiple lines", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input __="\n\ton click put \'hi!\' into me\n" />'}
				</Picoparsed>,
				'<input _="\n\ton click put \'hi!\' into me\n" />\n',
			);
		});
		await t.test("single quote", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input placeholder="it\'s me!" />'}
				</Picoparsed>,
				'<input placeholder="it\'s me!" />\n',
			);
		});
	});

	it("can insert the `_` directive", async t => {
		await t.test("with value ~", async () => {
			await assertRenders(
				<Picoparsed from={{ b, i }}>
					{'<b _="~"><i>hi!</i></b>'}
				</Picoparsed>,
				'<b><i>hi!</i></b>\n',
			);
		});
		await t.test("with value |", async () => {
			await assertRenders(
				<Picoparsed from={{ p }}>
					{'<p _="|">this is blocky!</p>'}
				</Picoparsed>,
				'<p>\n' +
				'	this is blocky!\n' +
				'</p>\n',
			);
		});
		await t.test("with value #id.class", async () => {
			await assertRenders(
				<Picoparsed from={{ p }}>
					{'<p _="#id.class">this has hashes and dots!</p>'}
				</Picoparsed>,
				'<p id="id" class="class">this has hashes and dots!</p>\n',
			);
		});
	});

	it("rejects invalid attribute names", async t => {
		await t.test("bad characters", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed from={{ input }}>
						{'<input thisHasASlash/ />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input thisHasAnEqualsSign= />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input thisHasANullByte\x00 />'}
					</Picoparsed>,
				],
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("quoted name", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed from={{ input }}>
						{'<input "thisIsAQuotedName" />'}
					</Picoparsed>,
					<Picoparsed from={{ input }}>
						{'<input \'thisIsASingleQuotedName\' />'}
					</Picoparsed>,
				],
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("empty name", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input ="something" />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
	});

	it("rejects invalid attribute values", async t => {
		await t.test("quotation mark character inside", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input placeholder="e.g. "hi"" />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("never closed", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input placeholder=" />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("no quotes", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input placeholder=hi />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("single quotes", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input placeholder=\'hi\' />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
	});

	it("rejects other cases of invalid attribute syntax", async t => {
		await t.test("spaces around equals sign", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input placeholder = "something" />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("value before name??", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input "something"=placeholder />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("no equals sign", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input placeholder "something" />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("colon instead of equals sign", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ input }}>
					{'<input placeholder:"something" />'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
	});
});
