import assert                 from "node:assert/strict";
import { describe, it }       from "node:test";
import Lux, { $, forward }    from "@lux/luxscript";
import { assertFailsToRender,
         assertRenders }      from "../helpers/asserts.ts";



describe("the `_` directive", () => {
	const Bold:   Lux.Component = (_, lux) => $("b", ...forward(lux));
	const Italic: Lux.Component = (_, lux) => $("i", ...forward(lux));
	const Text:   Lux.Component = (_, lux) => $("p", ...forward(lux));

	it("implements single placeholders", async t => {
		const slots        = ["#", "."] as const;
		const placeholders = ["&", "*"] as const;
		const depths       = [0, 1, 2]  as const;
		const invocations  = [
			(it: string) => `${it}`,
			(it: string) => `block__${it}`,
			(it: string) => `${it}--fancy`,
			(it: string) => `block__${it}--fancy`,
		] as const;
		const attributes = {
			"#": "id",
			".": "class",
		} as const;
		const parentChains = {
			"&": [
				"italic",
				"bold",
				"text",
			],
			"*": [
				"i",
				"italic",
				"b",
				"bold",
				"p",
				"text",
			],
		} as const;
		for (const depth of depths) {
			for (const placeholder of placeholders) {
				for (const slot of slots) {
					for (const invocation of invocations) {
						const description = (
							`depth ${depth}, ` +
							`placeholder ${placeholder}, ` +
							`slot ${slot}, ` +
							`invocation ${invocation}`
						);
						const annotation = slot + invocation(
							placeholder +
							"+".repeat(depth)
						);
						const attribute = attributes[slot];
						const parent = invocation(
							parentChains[placeholder][depth]
						);
						const expected = (
							'<p>\n' +
							'	<b>\n' +
							`		<i ${attribute}="${parent}">words</i>\n` +
							'	</b>\n' +
							'</p>\n'
						);
						await t.test(description, async () => {
							await assertRenders(
								<Text>
									<Bold>
										<Italic _={annotation}>
											words
										</Italic>
									</Bold>
								</Text>,
								expected,
							);
						});
					}
				}
			}
		}
	});

	it("implements multiple placeholders", async t => {
		await t.test("implements consecutive placeholders", async () => {
			await assertRenders(
				<a _="#*****" href="#">the screaming link</a>,
				'<a id="aaaaa" href="#">the screaming link</a>\n',
			);
		});

		await t.test("implements placeholders across segments", async () => {
			await assertRenders(
				<Text _="#the-great-&.&">words of wisdom</Text>,
				'<p id="the-great-text" class="text">words of wisdom</p>\n',
			);
		});

		await t.test("does both placeholder types in one place", async () => {
			await assertRenders(
				<Text _="&-which-is-a-*">words of wisdom</Text>,
				'<p class="text-which-is-a-p">words of wisdom</p>\n',
			);
		});

		await t.test("allows for getting the component name", async () => {
			const Box: Lux.Component = (_, lux) => {
				return <div _=".&.*+">{lux.children}</div>;
			};
			await assertRenders(
				<Box>this is a Box</Box>,
				'<div class="box">this is a Box</div>\n',
			);
		});

		await t.test("allows for BEM-like combinators", async () => {
			const PlaceholderDemo: Lux.Component = () => {
				return <Text _="&+__&">words of wisdom</Text>;
			};
			await assertRenders(
				<PlaceholderDemo/>,
				'<p class="placeholder-demo__text">words of wisdom</p>\n',
			);
		});
	});

	it("uses the & placeholder by default in empty segments", async t => {
		await t.test("in an ID", async () => {
			await assertRenders(
				<Text _="#">this is the only text there is</Text>,
				'<p id="text">this is the only text there is</p>\n',
			);
		});
		await t.test("in a class", async () => {
			await assertRenders(
				<Text _=".">this is one of many texts</Text>,
				'<p class="text">this is one of many texts</p>\n',
			);
		});
		await t.test("combined with other segments", async () => {
			await assertRenders(
				<Text _="#..another-class">two classes!</Text>,
				'<p id="text" class="another-class text">two classes!</p>\n',
			);
		});
	});

	it("errors if the parent chain is too short", async t => {
		await t.test("missing one real parent", async () => {
			await assertFailsToRender(
				<p _=".*+">not enough parents</p>,
				error => {
					assert(typeof error === "object");
					assert.partialDeepStrictEqual(
						{ ...error },
						{
							"code":    "notEnoughParents",
							"details": {
								"length":         1,
								"requiredLength": 2,
							},
						},
					);
					return true;
				},
			);
		});
		await t.test("missing two real parents", async () => {
			await assertFailsToRender(
				<main><p _="#*+++">not enough parents</p></main>,
				error => {
					assert(typeof error === "object");
					assert.partialDeepStrictEqual(
						{ ...error },
						{
							"code":    "notEnoughParents",
							"details": {
								"length":         2,
								"requiredLength": 4,
							},
						},
					);
					return true;
				},
			);
		});
		await t.test("missing one virtual parent", async () => {
			await assertRenders(
				<Text _=".*+">enough real parents</Text>,
				'<p class="text">enough real parents</p>\n',
			);
			await assertFailsToRender(
				<Text _=".&+">but not enough virtual parents</Text>,
				error => {
					assert(typeof error === "object");
					assert.partialDeepStrictEqual(
						{ ...error },
						{
							"code":    "notEnoughParents",
							"details": {
								"length":         1,
								"requiredLength": 2,
							},
						},
					);
					return true;
				},
			);
		});
		await t.test("missing two virtual parents", async () => {
			await assertRenders(
				<Text _="~">
					<Bold _=".*+++">enough real parents</Bold>
				</Text>,
				'<p><b class="text">enough real parents</b></p>\n',
			);
			await assertFailsToRender(
				<Text _="~">
					<Bold _=".&+++">but not enough virtual parents</Bold>
				</Text>,
				error => {
					assert(typeof error === "object");
					assert.partialDeepStrictEqual(
						{ ...error },
						{
							"code":    "notEnoughParents",
							"details": {
								"length":         2,
								"requiredLength": 4,
							},
						},
					);
					return true;
				},
			);
		});
	});
});
