import url                    from "node:url";
import Lux                    from "@lux/luxscript";
import { chapters }           from "../data/all.ts";
import places                 from "../helpers/places.ts";
import { chapterAbsolutePath,
         chapterSourcePath }  from "../helpers/path.ts";



export async function site(): Promise<Record<string, Lux.Component>> {
	return Object.fromEntries(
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
				} = await import(url.pathToFileURL(sourcePath).href);
				return [targetPath, component] as const;
			}),
		),
	);
}
