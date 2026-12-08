import path                from "node:path";
import { Chapter, Places } from "../helpers/types.ts";



function chapterAbsoluteDirectory({
	chapter,
	places,
}: {
	"chapter": Chapter;
	"places":  Places;
}): string {
	const isInRoot = "isInRoot" in chapter && chapter["isInRoot"];
	return isInRoot ? places["root"] : places["tutorial"];
}


export function chapterAbsolutePath({
	chapter,
	places,
}: {
	"chapter": Chapter;
	"places":  Places;
}): string {
	return path.resolve(
		chapterAbsoluteDirectory({ "chapter": chapter, "places": places }),
		`${chapter["filename"]}.md`,
	);
}


export function chapterRelativePath({
	basePath,
	chapter,
	places,
}: {
	"basePath": string;
	"chapter":  Chapter;
	"places":   Places;
}): string {
	return path.relative(basePath, chapterAbsolutePath({
		"chapter": chapter,
		"places":  places,
	}));
}


export function chapterSourcePath({
	chapter,
	places,
}: {
	"chapter": Chapter;
	"places":  Places;
}): string {
	return path.resolve(
		places["tutorialPages"],
		`${chapter["filename"]}.js`,
	);
}


export function toPosix(thePath: string): string {
	return path.normalize(thePath).replaceAll(path.sep, path.posix.sep);
}
