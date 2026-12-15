import { describe, it }  from "node:test";
import Lux               from "@lux/luxscript";
import { Picoparsed }    from "../components/picoparser.tsx";
import { assertRenders } from "../helpers/asserts.ts";
import { b, i, p }       from "../helpers/forwards.ts";



describe("Picoparser", () => {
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

	it("can insert the `class:list` directive", async t => {
		await t.test("with value 'a b c'", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i class:list="a b c"></i>'}
				</Picoparsed>,
				'<i class="a b c"></i>\n',
			);
		});
		await t.test("with value 'c b a'", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i class:list="c b a"></i>'}
				</Picoparsed>,
				'<i class="a b c"></i>\n',
			);
		});
		await t.test("with value 'more a c b c a'", async () => {
			await assertRenders(
				<Picoparsed from={{ i }}>
					{'<i class:list="more a c b c a"></i>'}
				</Picoparsed>,
				'<i class="a b c more"></i>\n',
			);
		});
	});
});
