import files                  from "node:fs/promises";
import Lux, { Renderer }      from "luxscript";
import chapters               from "./data/chapters.json" with { "type": "json" };
import places                 from "./helpers/places.ts";
import { chapterAbsolutePath,
         chapterSourcePath }  from "./helpers/path.ts";



await async function(): Promise<void> {
	const siteObject = Object.fromEntries(
		await Promise.all(
			Object.entries(chapters)
			.map(async ([, value]) => {
				const sourcePath = chapterSourcePath({
					"chapter": value,
					"places":  places,
				});
				const targetPath = chapterAbsolutePath({
					"chapter": value,
					"places":  places,
				});
				const {
					default: component,
				}: {
					default: Lux.Component;
				} = await import(sourcePath);
				return [targetPath, component] as const;
			}),
		),
	);
	await Renderer.runSite(
		siteObject,
		{
			additionalEscapes: { ">": "&gt;" },
		},
		(file, contents) => {
			return files.writeFile(file, contents);
		},
	);
}();
