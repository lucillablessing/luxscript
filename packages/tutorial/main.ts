import files        from "node:fs/promises";
import { Renderer } from "@lux/luxscript";
import { site }     from "./helpers/site.ts";



await async function(): Promise<void> {
	await Renderer.runSite(
		await site(),
		{
			additionalEscapes: { ">": "&gt;" },
		},
		(file, contents) => {
			return files.writeFile(file, contents);
		},
	);
}();
