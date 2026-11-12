import path              from "node:path/posix";
import { describe, it }  from "node:test";
import Lux, { Renderer } from "luxscript";
import { site }          from "./helpers/site.ts";



describe("luxscript", () => {
	it("renders the tutorial correctly", async t => {
		for (const [key, Component] of Object.entries(await site())) {
			const basename = path.basename(key);
			const description = `renders chapter "${basename}" correctly`;
			await t.test(description, async u => {
				u.assert.snapshot(await Renderer.render(<Component/>));
			});
		}
	});
});
