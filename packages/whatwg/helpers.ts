import assert from "node:assert/strict";
import files  from "node:fs";
import path   from "node:path";



export const Dirname   = import.meta.dirname;
export const Root      = path.resolve(Dirname, "..", "..");
export const Generated = path.resolve(Root, "lux", "generated");

export const HtmlListsToUpdate = {
	"Void elements":               "void.ts",
	"Raw text elements":           "raw-text.ts",
	"Escapable raw text elements": "escapable-raw-text.ts",
} as const;


export function extractDdAfterHeader(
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


export function extractElementsList(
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


export function checkUpdateInElementsList(
	current: object,
	fetched: object,
): void {
	assert.deepEqual(current, fetched);
}


export function writeUpdatedElementsList(
	filePath: string,
	current:  object,
	fetched:  object,
): void {
	try {
		checkUpdateInElementsList(current, fetched);
		console.log(`Nothing to update for ${filePath}`);
	} catch {
		const jsonString = JSON.stringify(fetched, undefined, "\t");
		files.writeFileSync(
			path.join(Generated, filePath),
			`export default ${jsonString} as const;\n`,
		);
		console.info(`Updated ${filePath}`);
	}
}
