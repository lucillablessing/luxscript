import assert                       from "node:assert/strict";
import files                        from "node:fs";
import path                         from "node:path";
import { Generated,
         HtmlListsToUpdate,
         checkUpdateInElementsList,
         extractElementsList,
         writeUpdatedElementsList } from "./helpers.ts";



async function whatwg({
	write,
}: {
	"write": boolean;
}): Promise<void> {
	const response = await fetch(
		"https://raw.githubusercontent.com/whatwg/html/refs/heads/main/source",
	);
	const data = await response.text();
	for (const [header, filePath] of Object.entries(HtmlListsToUpdate)) {
		const fileContents = files.readFileSync(
			path.join(Generated, filePath),
			"utf-8",
		);
		assert(
			fileContents.startsWith("export default ") &&
			fileContents.endsWith(" as const;\n"),
			`unexpected pseudo-JSON format at ${filePath}`,
		);
		const current: unknown = JSON.parse(
			fileContents.slice(
				"export default ".length,
				-" as const;\n".length,
			),
		);
		assert(
			typeof current === "object" && current !== null,
			`non-object found encoded at ${filePath}`,
		);
		const fetched = Object.fromEntries(
			extractElementsList(data, header).map(it => [it, true] as const)
		);
		if (write) {
			writeUpdatedElementsList(filePath, current, fetched);
		} else {
			try {
				checkUpdateInElementsList(current, fetched);
				console.log(`${filePath} is up to date`);
			}
			catch (error: unknown) {
				console.error(`${filePath} is not up to date:`);
				if (error instanceof assert.AssertionError) {
					console.log(error.message);
				}
			}
		}
	}
}


export function whatwgRead(): Promise<void> {
	return whatwg({ "write": false });
}


export function whatwgWrite(): Promise<void> {
	return whatwg({ "write": true });
}
