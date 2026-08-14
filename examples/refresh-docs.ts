import files from "node:fs";
import path  from "node:path";



const DIRNAME   = import.meta.dirname;
const EXAMPLES  = DIRNAME;
const ROOT      = path.join(DIRNAME, "..");
const DOCS      = path.join(ROOT, "docs");
const DOCS_GLOB = path.join(DOCS, "*.md");
const README    = path.join(ROOT, "readme.md");

const R = "\x1b[31m";
const Y = "\x1b[33m";
const G = "\x1b[32m";
const C = "\x1b[36m";
const X = "\x1b[0m";

const log = Object.assign(
	(it: string) => console.log(it),
	{
		error:   (it: string) => console.log(`${R}${it}${X}`),
		warning: (it: string) => console.log(`${Y}${it}${X}`),
		notice:  (it: string) => console.log(`${G}${it}${X}`),
		info:    (it: string) => console.log(`${C}${it}${X}`),
	} as const,
);


function pipe<T>(it: T, ...functions: Array<(it: T) => T>): T {
	return functions.reduce((state, next) => next(state), it);
}


function getHeading(filename: string): string | undefined {
	const filePath     = path.join(DOCS, filename);
	const fileContents = files.readFileSync(filePath, "utf-8");
	const match        = /^# (.*?)\n/.exec(fileContents);
	if (match == null || match[1] == null) {
		log.warning(`Heading not found in ${filename}`);
	}
	return (
		match == null || match[1] == null ?
		undefined :
		match[1]
	);
}


function getTocSections(): Array<{ "file": string, "title": string }> {
	return (
		files.globSync(DOCS_GLOB)
		.map(it => path.basename(it))
		.toSorted()
		.flatMap(it => {
			const heading = getHeading(it);
			return (
				heading == null ?
				[] :
				[{ "file": it, "title": heading }]
			);
		})
	);
}


function updateCodeSnippet(contents: string): string | undefined {
	const lines = contents.split("\n");
	if (!(0 in lines)) {
		return undefined;
	} else {
		const filePath = lines[0];
		const match = [
			/^\/\/ (.*?)$/,
			/^<!-- (.*?) -->$/,
		].map(it => it.exec(filePath)).find(it => it != null);
		if (match == null || match[1] == null) {
			return undefined;
		} else {
			const fileFullPath = path.join(EXAMPLES, match[1]);
			const fileContents = files.readFileSync(fileFullPath, "utf-8");
			const newContents  = [
				filePath,
				"",
				fileContents.trimEnd(),
			].join("\n");
			if (contents.trimEnd() !== newContents) {
				log.info(`Code snippet changed: ${match[1]}`);
			}
			return newContents;
		}
	}
}


function updateCodeSnippets(contents: string): string {
	return contents.replaceAll(
		/^```(?!$)(.*?)^```$/gms,
		(original: string, $1: unknown) => {
			const inner       = String($1);
			const backticks   = "```";
			const [tag, code] = inner.split(/\n(.*)/s);
			if (tag == null || code == null) {
				return original;
			} else {
				const newCode = updateCodeSnippet(code);
				return (
					newCode == null ?
					original :
					[
						`${backticks}${tag}`,
						newCode,
						`${backticks}`,
					].join("\n")
				);
			}
		},
	);
}


function updateLink(
	text:       string,
	linkTo:     string,
	relativeTo: string,
): string | undefined {
	if (!linkTo.startsWith("./")) {
		return undefined;
	} else {
		const match = /^\.\/\d+-(.*?\.md)(#.*?)?$/.exec(linkTo);
		if (match == null || match[1] == null) {
			return undefined;
		} else {
			const glob         = path.join(DOCS, `*-${match[1]}`);
			const replacements = files.globSync(glob);
			if (!(0 in replacements)) {
				return undefined;
			} else {
				const newPath = path.relative(relativeTo, replacements[0]);
				const newTo   = `./${newPath}${match[2] ?? ""}`;
				if (linkTo !== newTo) {
					log.info(`Link changed: '${linkTo}' -> '${newTo}'`);
				}
				return `[${text}](${newTo})`;
			}
		}
	}
}


function updateLinks(contents: string, relativeTo: string): string {
	return contents.replaceAll(
		/\[(.*?)\]\((.*?)\)/g,
		(original: string, $1: unknown, $2: unknown) => {
			const text   = String($1);
			const linkTo = String($2);
			return updateLink(text, linkTo, relativeTo) ?? original;
		}
	);
}


function updateToc(contents: string): string {
	return contents.replace(
		/^## contents(.*)/ms,
		(_: string, $1: unknown) => {
			const sections = getTocSections();
			const oldToc   = String($1).trim();
			const newToc   = sections.map(({ file, title }, index) => {
				const printedIndex = String(index).padStart(2, "0");
				const filePath     = path.join(DOCS, file);
				const filePathHere = path.relative(ROOT, filePath);
				const newPath      = `./${filePathHere}`;
				return `${printedIndex}. [${title}](${newPath})`;
			}).join("\n");
			if (oldToc !== newToc) {
				log.info("Table of contents changed");
			}
			return `## contents\n\n${newToc}\n`;
		},
	);
}


~function(): void {
	const readmeContents    = files.readFileSync(README, "utf-8");
	const newReadmeContents = pipe(
		readmeContents,
		it => updateCodeSnippets(it),
		it => updateLinks(it, ROOT),
		it => updateToc(it),
	);
	if (readmeContents !== newReadmeContents) {
		files.writeFileSync(README, newReadmeContents, "utf-8");
	} else {
		log("readme.md is up to date");
	}
	for (const docPath of files.globSync(DOCS_GLOB).toSorted()) {
		const shortDocPath   = path.basename(docPath);
		const docContents    = files.readFileSync(docPath, "utf-8");
		const newDocContents = pipe(
			docContents,
			it => updateCodeSnippets(it),
			it => updateLinks(it, DOCS),
		);
		if (docContents !== newDocContents) {
			files.writeFileSync(docPath, newDocContents, "utf-8");
		} else {
			log(`${shortDocPath} is up to date`);
		}
	}
}();
