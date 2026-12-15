import { describe, it }         from "node:test";
import Lux                      from "@lux/luxscript";
import { assertAllFailToRender,
         assertAllRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("the `class:list` directive", () => {
	it("silently handles undefined, null, and booleans", async () => {
		await assertAllRender(
			[
				<p class:list={undefined} />,
				<p class:list={null} />,
				<p class:list={false} />,
				<p class:list={true} />,
			],
			'<p></p>\n',
		);
	});

	it("handles one-word strings", async t => {
		await t.test("preserves them", async () => {
			await assertRenders(
				<p class:list="test" />,
				'<p class="test"></p>\n',
			);
		});
		await t.test("trims them", async () => {
			await assertAllRender(
				[
					<p class:list="   i-am-trimmed   " />,
					<p class:list={"\ti-am-trimmed\t"} />,
					<p class:list={"\ni-am-trimmed\n"} />,
					<p class:list={"\ri-am-trimmed\r"} />,
				],
				'<p class="i-am-trimmed"></p>\n',
			);
		});
	});

	it("handles multiword strings: trims, nubs, and sorts", async () => {
		await assertAllRender(
			[
				<p class:list="a b c" />,
				<p class:list="c b a" />,
				<p class:list="a   b   c   " />,
				<p class:list="   b   a   c" />,
				<p class:list="a a a b c" />,
				<p class:list="b  c  c  c    a" />,
				<p class:list="  a b c   c b a" />,
			],
			'<p class="a b c"></p>\n',
		);
	});

	it("handles strings with - and _", async () => {
		await assertAllRender(
			[
				<p class:list="a_class another-class" />,
				<p class:list="another-class a_class" />,
			],
			'<p class="a_class another-class"></p>\n',
		);
	});

	it("handles arrays: trims, nubs, and sorts", async () => {
		await assertAllRender(
			[
				<p class:list={["d", "e", "f"]} />,
				<p class:list={["f", "e", "d"]} />,
				<p class:list={["  d  ", "\tf", "e\t"]} />,
				<p class:list={["d f", "e"]} />,
				<p class:list={["\tf   d", "e  "]} />,
				<p class:list={["d d", "e", "f"]} />,
				<p class:list={["\nf", "d", "e e   e"]} />,
				<p class:list={["d e", "e f", "f d"]} />,
				<p class:list={["d", "d", "e", "f", "f", "e"]} />,
				<p class:list={["d", " d", "e ", " f ", "f", "e"]} />,
				<p class:list={["d e f", " ", "\t", "\n", "\r"]} />,
			],
			'<p class="d e f"></p>\n',
		);
	});

	it("handles non-array iterables: trims, nubs, and sorts", async () => {
		await assertAllRender(
			[
				<p class:list={{
					[Symbol.iterator]: function*() {
						yield "g";
						yield "h";
						yield "i";
					},
				}} />,
				<p class:list={{
					[Symbol.iterator]: function*() {
						yield "i";
						yield "  i  ";
						yield "g h g h";
						yield "h   h  \t  g\r";
					},
				}} />,
				<p class:list={new Set("ghi")} />,
				<p class:list={Iterator.from("ghi")} />,
			],
			'<p class="g h i"></p>\n',
		);
	});

	it("handles non-iterable objects: trims, nubs, and sorts", async () => {
		await assertAllRender(
			[
				<p class:list={{ "j": true, "k": true, "l": true }} />,
				<p class:list={{ "j k l": true, "m": false }} />,
				<p class:list={{ "j": 1, "k": 2, "l": 3, "m": 0 }} />,
				<p class:list={{ "j": "j", "k": "k", "l": "l", "m": "" }} />,
				<p class:list={{ "j k": true, "k l": true, "l j": true }} />,
				<p class:list={{ "   j\t": true, "k \n l  ": true }} />,
				<p class:list={{ "l k j": true, "j k l": undefined }} />,
				<p class:list={{ "j j j": true, "k k": true, "l": true }} />,
			],
			'<p class="j k l"></p>\n',
		);
	});

	it("handles nested objects", async () => {
		await assertAllRender(
			[
				<p class:list={[["m"], ["n", "o"]]} />,
				<p class:list={["o", { "n m": true }, true, false]} />,
				<p class:list={{
					[Symbol.iterator]: function*() {
						yield "   o   ";
						yield ["o n"];
						yield ["m", "m m", "m\tn\t"];
						yield { "n": 1 };
					},
				}} />,
			],
			'<p class="m n o"></p>\n',
		);
	});

	it("fails to render with a wrong type", async () => {
		await assertAllFailToRender(
			[
				<p class:list={0} />,
				<p class:list={0n} />,
				<p class:list={Symbol()} />,
				<p class:list={() => {}} />,
				<p class:list={new WeakSet()} />,
				<p class:list={Promise.resolve()} />,
			],
			{ "code": "classListWrongType" },
		);
	});

	it("is ignored if class attribute is present", async () => {
		await assertRenders(
			<p class="  r q p  " class:list="p q r" />,
			'<p class="  r q p  "></p>\n',
		);
	});

	it("renders nothing if resolved class attribute is empty", async () => {
		await assertAllRender(
			[
				<p class:list="" />,
				<p class:list=" " />,
				<p class:list={"\t\r\n"} />,
				<p class:list={[]} />,
				<p class:list={["", " ", "  "]} />,
				<p class:list={{ "a": false, "b": null, "c": NaN }} />,
				<p class:list={{
					[Symbol.iterator]: function*() {
						yield " ";
						yield true;
						yield undefined;
					},
				}} />,
			],
			'<p></p>\n',
		);
	});
});
