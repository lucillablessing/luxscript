import { describe, it }         from "node:test";
import Lux                      from "@lux/luxscript";
import { Picoparsed }           from "../components/picoparser.tsx";
import { assertAllFailToRender,
         assertFailsToRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("Picoparser", () => {
	it("can parse raw text", async t => {
		await t.test("can parse 'hi!'", async () => {
			await assertRenders(
				<Picoparsed>hi!</Picoparsed>,
				'hi!\n',
			);
		});
		await t.test("can parse wild text", async () => {
			await assertRenders(
				<Picoparsed>{'\x00\x11\x12\x13\x14 >\'"'}</Picoparsed>,
				'\x00\x11\x12\x13\x14 >\'"\n',
			);
		});
	});

	it("can parse raw < in some cases", async t => {
		await t.test("can parse '1 < 2'", async () => {
			await assertRenders(
				<Picoparsed>{'1 < 2'}</Picoparsed>,
				'1 &lt; 2\n',
			);
		});
		await t.test("can parse '1 </ 2', whatever that means", async () => {
			await assertRenders(
				<Picoparsed>{'1 </ 2'}</Picoparsed>,
				'1 &lt;/ 2\n',
			);
		});
		await t.test("can parse '1 <= 2'", async () => {
			await assertRenders(
				<Picoparsed>{'1 <= 2'}</Picoparsed>,
				'1 &lt;= 2\n',
			);
		});
		await t.test("can parse '1 </= 2'", async () => {
			await assertRenders(
				<Picoparsed>{'1 </= 2'}</Picoparsed>,
				'1 &lt;/= 2\n',
			);
		});
	});

	it("rejects invalid use of <", async t => {
		await t.test("can't parse text ending with <", async () => {
			await assertFailsToRender(
				<Picoparsed>{'<'}</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("can't parse text with embedded < + alpha", async () => {
			await assertAllFailToRender(
				[
					<Picoparsed>{'a<b'}</Picoparsed>,
					<Picoparsed>{'A<B'}</Picoparsed>,
					<Picoparsed>{'_<_'}</Picoparsed>,
				],
				{ "code": "picoparserParseError" },
			);
		});
		await t.test("can't parse text with embedded </ + alpha", async () => {
			await assertFailsToRender(
				<Picoparsed>
					{'my favourite operators are >/greater and </less!'}
				</Picoparsed>,
				{ "code": "picoparserParseError" },
			);
		});
	});
});
