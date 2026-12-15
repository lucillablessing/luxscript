import { describe, it }    from "node:test";
import Lux, { $, forward } from "@lux/luxscript";
import { assertAllRender } from "../helpers/asserts.ts";



describe("the `_` directive", () => {
	it("is ignored if empty but not `true`", async () => {
		await assertAllRender(
			[
				<main _={undefined} />,
				<main _={null} />,
				<main _={false} />,
				<main _="" />,
				<main _={[]} />,
			],
			'<main></main>\n',
		);
	});

	it("is equivalent to '.&' if `true`", async () => {
		const Main: Lux.Component = (_, lux) => $("main", ...forward(lux));
		await assertAllRender(
			[
				<Main _ />,
				<Main _=".&" />,
			],
			'<main class="main"></main>\n',
		);
	});
});
