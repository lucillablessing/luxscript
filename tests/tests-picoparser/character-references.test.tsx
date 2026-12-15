import { describe, it }   from "node:test";
import Lux                from "@lux/luxscript";
import { Picoparsed }     from "../components/picoparser.tsx";
import { assertAllRender,
         assertRenders }  from "../helpers/asserts.ts";
import { input }          from "../helpers/forwards.ts";



describe("Picoparser", () => {
	it("can parse character references in text", async t => {
		await t.test("recognizes &lt; with an alpha", async () => {
			await assertRenders(
				<Picoparsed>{'a&lt;b'}</Picoparsed>,
				'a&lt;b\n',
			);
		});
		await t.test("recognizes &lt; with / + alpha", async () => {
			await assertRenders(
				<Picoparsed>
					{'my favourite operators are >/greater and &lt;/less!'}
				</Picoparsed>,
				'my favourite operators are >/greater and &lt;/less!\n',
			);
		});
		await t.test("recognizes &lt; with >", async () => {
			await assertRenders(
				<Picoparsed>{'mconcat = foldr &lt;> mempty'}</Picoparsed>,
				'mconcat = foldr &lt;> mempty\n',
			);
		});
		await t.test("recognizes &lt; at end of text", async () => {
			await assertRenders(
				<Picoparsed>{'&lt;'}</Picoparsed>,
				'&lt;\n',
			);
		});
		await t.test("recognizes &lt; even where unnecessary", async () => {
			await assertAllRender(
				[
					<Picoparsed>{'1 < 2'}</Picoparsed>,
					<Picoparsed>{'1 &lt; 2'}</Picoparsed>,
				],
				'1 &lt; 2\n',
			);
		});
		await t.test("recognizes &amp;", async () => {
			await assertAllRender(
				[
					<Picoparsed>{'4 & 5 == 1'}</Picoparsed>,
					<Picoparsed>{'4 &amp; 5 == 1'}</Picoparsed>,
				],
				'4 &amp; 5 == 1\n',
			);
		});
	});

	it("can parse character references in attribute values", async t => {
		await t.test("recognizes &quot;", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input placeholder="e.g. &quot;hi&quot;" />'}
				</Picoparsed>,
				'<input placeholder="e.g. &quot;hi&quot;" />\n',
			);
		});
		await t.test("recognizes &amp;", async () => {
			await assertRenders(
				<Picoparsed from={{ input }}>
					{'<input placeholder="e.g. a &amp; b" />'}
				</Picoparsed>,
				'<input placeholder="e.g. a &amp; b" />\n',
			);
		});
	});
});
