import { describe, it }          from "node:test";
import Lux                       from "@lux/luxscript";
import { assertAllFailToRender } from "../helpers/asserts.ts";



describe("the `_` directive", () => {
	it("fails to render with a wrong type", async () => {
		await assertAllFailToRender(
			[
				<p _={0} />,
				<p _={0n} />,
				<p _={Symbol()} />,
				<p _={() => {}} />,
				<p _={{}} />,
				<p _={Promise.resolve()} />,
			],
			{ "code": "annotationWrongType" },
		);
	});

	it("fails to render with nested wrong types", async () => {
		await assertAllFailToRender(
			[
				<p _={["#id", ".class", 0]} />,
				<p _={["#id", [".class", 0]]} />,
				<p _={["#id", [".class", [0]]]} />,
			],
			{ "code": "annotationWrongType" },
		);
	});
});
