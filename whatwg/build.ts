import assert from "node:assert/strict";
import files  from "node:fs";
import path   from "node:path";



const DIRNAME   = import.meta.dirname;
const ROOT      = path.join(DIRNAME, "..");
const GENERATED = path.join(ROOT, "lux", "generated");

const HtmlListsToUpdate = {
	"Void elements":               "void.json",
	"Raw text elements":           "raw-text.json",
	"Escapable raw text elements": "escapable-raw-text.json",
} as const;


function extractDdAfterHeader(
	data:   string,
	header: string,
): string {
	const dtDfnHeader = `<dt><dfn>${header}</dfn></dt>`;
	const headerIndex = data.indexOf(dtDfnHeader);
	assert(
		headerIndex !== -1,
		`${dtDfnHeader} not in response string`,
	);
	const ddStartIndex = data.indexOf("<dd>",  headerIndex);
	const ddEndIndex   = data.indexOf("</dd>", headerIndex);
	assert(
		ddStartIndex !== -1 && ddEndIndex !== -1,
		`${dtDfnHeader} doesn't have a <dd> element following it`,
	);
	assert(
		data.slice(headerIndex, ddStartIndex).trimEnd() === dtDfnHeader,
		`${dtDfnHeader} isn't immediately followed by a <dd> element`,
	);
	const ddString = data.slice(
		ddStartIndex + "<dd>".length,
		ddEndIndex,
	);
	assert(
		ddString !== "",
		`<dd> element following ${dtDfnHeader} is empty`,
	);
	return ddString;
}


function extractElementsList(
	data:   string,
	header: string,
): string[] {
	const dtDfnHeader = `<dt><dfn>${header}</dfn></dt>`;
	const ddString    = extractDdAfterHeader(data, header);
	const ddSplits    = ddString.split(/,\s+/);
	assert(
		ddSplits.every(it => (
			it.startsWith("<code>") && it.endsWith("</code>")
		)),
		`<dd> element following ${dtDfnHeader} has not just <code> elements`,
	);
	const list = ddSplits.map(it => (
		it.slice("<code>".length, -"</code>".length)
	));
	return list.toSorted();
}


function checkUpdateInElementsList(
	current: object,
	fetched: object,
): void {
	assert.deepEqual(current, fetched);
}


function writeUpdatedElementsList(
	filePath: string,
	current:  object,
	fetched:  object,
): void {
	try {
		checkUpdateInElementsList(current, fetched);
		console.log(`Nothing to update for ${filePath}`);
	} catch {
		files.writeFileSync(
			path.join(GENERATED, filePath),
			JSON.stringify(fetched, undefined, "\t") + "\n",
		);
		console.info(`Updated ${filePath}`);
	}
}


function updateGeneratedJsons(
	data:      string,
	willWrite: boolean,
): void {
	for (const [header, filePath] of Object.entries(HtmlListsToUpdate)) {
		const current: unknown = JSON.parse(files.readFileSync(
			path.join(GENERATED, filePath),
			"utf-8",
		));
		assert(
			typeof current === "object" && current !== null,
			`non-object found encoded at ${filePath}`,
		);
		const fetched = Object.fromEntries(
			extractElementsList(data, header).map(it => [it, true] as const)
		);
		if (willWrite) {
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


await async function(): Promise<void> {
	const argv      = process.argv;
	const willWrite = argv.includes("write");
	const response  = await fetch(
		"https://raw.githubusercontent.com/whatwg/html/refs/heads/main/source",
	);
	const data = await response.text();
	updateGeneratedJsons(data, willWrite);
}();
