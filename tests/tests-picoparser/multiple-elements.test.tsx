import { describe, it }          from "node:test";
import Lux                       from "@lux/luxscript";
import { Picoparsed }            from "../components/picoparser.tsx";
import { assertAllRender,
         assertFailsToRender,
         assertRenders }         from "../helpers/asserts.ts";
import { b, body, div, html, i } from "../helpers/forwards.ts";



describe("Picoparser", () => {
	it("can parse multiple elements", async t => {
		await t.test("text with embedded element", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'here <i>I</i> am!'}
				</Picoparsed>,
				'here <i>I</i> am!\n',
			);
		});
		await t.test("two elements", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i>one</i><i>two</i>'}
				</Picoparsed>,
				'<i>one</i><i>two</i>\n',
			);
		});
		await t.test("two elements and text", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'two <i>three</i> five <i>seven</i> eleven'}
				</Picoparsed>,
				'two <i>three</i> five <i>seven</i> eleven\n',
			);
		});
		await t.test("two different elements", async () => {
			await assertRenders(
				<Picoparsed from={{ b, i }}>
					{'<b>bold</b><i>italic</i>'}
				</Picoparsed>,
				'<b>bold</b><i>italic</i>\n',
			);
		});
		await t.test("nested elements", async () => {
			await assertRenders(
				<Picoparsed from={{ b, i }}>
					{'<b><i>bold and italic!</i></b>'}
				</Picoparsed>,
				'<b>\n' +
				'	<i>bold and italic!</i>\n' +
				'</b>\n',
			);
		});
		await t.test("many nested elements", async () => {
			await assertRenders(
				<Picoparsed from={{ body, div, html }}>
					{'<html><body><div>tiny website</div></body></html>'}
				</Picoparsed>,
				'<html>\n' +
				'	<body>\n' +
				'		<div>tiny website</div>\n' +
				'	</body>\n' +
				'</html>\n',
			);
		});
	});

	it("supports eliding tag names", async t => {
		await t.test("with two elements side by side", async () => {
			await assertAllRender(
				[
					<Picoparsed from={{ b, i }}>
						{'a <b>first</b> b <i>second</i> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <b>first</> b <i>second</i> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <>first</b> b <i>second</i> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <b>first</b> b <i>second</> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <b>first</> b <i>second</> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <>first</b> b <i>second</> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <b>first</b> b <>second</i> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <b>first</> b <>second</i> c'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'a <>first</b> b <>second</i> c'}
					</Picoparsed>,
				],
				'a <b>first</b> b <i>second</i> c\n',
			);
		});
		await t.test("with two nested elements", async () => {
			await assertAllRender(
				[
					<Picoparsed from={{ b, i }}>
						{'start <b><i>bold and italic!</i></b> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <b><i>bold and italic!</i></> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <><i>bold and italic!</i></b> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <b><i>bold and italic!</i></b> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <b><i>bold and italic!</></> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <><>bold and italic!</i></b> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <b><i>bold and italic!</i></b> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <b><i>bold and italic!</></> end'}
					</Picoparsed>,
					<Picoparsed from={{ b, i }}>
						{'start <><>bold and italic!</i></b> end'}
					</Picoparsed>,
				],
				'start <b>\n' +
				'	<i>bold and italic!</i>\n' +
				'</b> end\n',
			);
		});
	});

	it("fails to parse malformed input", async t => {
		await t.test("too many starting tags", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ i }}>
					{'<i><i>two for one??</i>'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("too many ending tags", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ i }}>
					{'<i>one for two??</i></i>'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("non-LIFO tags", async () => {
			await assertFailsToRender(
				<Picoparsed from={{ b, i }}>
					{'<b><i>bold and italic??</b></i>'}
				</Picoparsed>,
				{ "code": "picoparserInconsistentName" },
			);
		});
	});
});
