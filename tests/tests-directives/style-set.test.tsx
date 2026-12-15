import { describe, it }         from "node:test";
import Lux                      from "@lux/luxscript";
import { assertAllFailToRender,
         assertAllRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("the `style:set` directive", () => {
	it("silently handles undefined, null, and booleans", async () => {
		await assertAllRender(
			[
				<p style:set={undefined} />,
				<p style:set={null} />,
				<p style:set={false} />,
				<p style:set={true} />,
			],
			'<p></p>\n',
		);
	});

	it("handles objects with strings", async t => {
		await t.test("preserves them", async () => {
			await assertRenders(
				<p style:set={{ "color": "red" }} />,
				'<p style="color: red"></p>\n',
			);
		});
		await t.test("trims them", async () => {
			await assertRenders(
				<p style:set={{ " color ": " blue " }} />,
				'<p style="color: blue"></p>\n',
			);
		});
		await t.test("combines them", async () => {
			await assertRenders(
				<p style:set={{ "color": "red", "display": "none" }} />,
				'<p style="color: red; display: none"></p>\n',
			);
		});
	});

	it("handles objects with strings and numbers", async t => {
		await t.test("handles zero", async () => {
			await assertAllRender(
				[
					<p style:set={{ "margin": "0" }} />,
					<p style:set={{ "margin": 0 }} />,
					<p style:set={{ "margin": 0n }} />,
				],
				'<p style="margin: 0"></p>\n',
			);
		});
		await t.test("handles nonzero", async () => {
			await assertAllRender(
				[
					<p style:set={{ "flex": "20" }} />,
					<p style:set={{ "flex": 20 }} />,
					<p style:set={{ "flex": 0x14 }} />,
					<p style:set={{ "flex": 0b10100 }} />,
					<p style:set={{ "flex": 20n }} />,
					<p style:set={{ "flex": 0x14n }} />,
					<p style:set={{ "flex": 0b10100n }} />,
				],
				'<p style="flex: 20"></p>\n',
			);
		});
		await t.test("combines them", async () => {
			await assertRenders(
				<p style:set={{ "display": "none", "margin": 0 }} />,
				'<p style="display: none; margin: 0"></p>\n',
			);
		});
	});

	it("handles objects with undefined, null, and booleans", async () => {
		await assertAllRender(
			[
				<p style:set={{ "color": "red", "display": undefined }} />,
				<p style:set={{ "color": "red", "display": null }} />,
				<p style:set={{ "color": "red", "display": false }} />,
				<p style:set={{ "color": "red", "display": true }} />,
			],
			'<p style="color: red"></p>\n',
		);
	});

	it("converts underscores to hyphens in keys", async t => {
		await t.test("handles medial underscores", async () => {
			await assertAllRender(
				[
					<p style:set={{ "font-size": "1rem" }} />,
					<p style:set={{ "font_size": "1rem" }} />,
					<p style:set={{ font_size: "1rem" }} />,
				],
				'<p style="font-size: 1rem"></p>\n',
			);
		});
		await t.test("handles initial underscores", async () => {
			await assertAllRender(
				[
					<p style:set={{ "--primary-color": "#decade" }} />,
					<p style:set={{ "__primary_color": "#decade" }} />,
					<p style:set={{ __primary_color: "#decade" }} />,
				],
				'<p style="--primary-color: #decade"></p>\n',
			);
		});
	});

	it("does not convert underscores to hyphens in values", async () => {
		await assertAllRender(
			[
				<p style:set={{ "box-sizing": "border_box" }} />,
				<p style:set={{ "box_sizing": "border_box" }} />,
				<p style:set={{ box_sizing: "border_box" }} />,
			],
			'<p style="box-sizing: border_box"></p>\n',
		);
	});

	it("fails to render with a wrong type", async () => {
		await assertAllFailToRender(
			[
				<p style:set={0} />,
				<p style:set={0n} />,
				<p style:set="color: red;" />,
				<p style:set={Symbol()} />,
				<p style:set={() => {}} />,
				<p style:set={[]} />,
				<p style:set={new Set()} />,
				<p style:set={Promise.resolve()} />,
			],
			{ "code": "styleSetWrongType" },
		);
	});

	it("fails to render if it contains non-primitive values", async () => {
		await assertAllFailToRender(
			[
				<p style:set={{ "color": Symbol() }} />,
				<p style:set={{ "color": () => {} }} />,
				<p style:set={{ "color": {} }} />,
				<p style:set={{ "color": [] }} />,
				<p style:set={{ "color": new Set() }} />,
				<p style:set={{ "color": Promise.resolve() }} />,
			],
			{ "code": "styleSetHasNonPrimitive" },
		);
	});

	it("is ignored if style attribute is present", async () => {
		await assertRenders(
			<p
				style=" display: none; color: red; "
				style:set={{ "color": "red", "display": "none" }}
			/>,
			'<p style=" display: none; color: red; "></p>\n',
		);
	});

	it("renders nothing if resolved style attribute is empty", async () => {
		await assertAllRender(
			[
				<p style:set={{}} />,
				<p style:set={{ "color": undefined }} />,
				<p style:set={{ "color": true, "display": null }} />,
			],
			'<p></p>\n',
		);
	});
});
