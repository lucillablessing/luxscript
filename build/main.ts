import files        from "node:fs/promises";
import path         from "node:path";
import tsBlankSpace from "ts-blank-space";
import tsconfig     from "../tsconfig.json" with { "type": "json" };



const include = tsconfig.include;
const includedFiles = (await Promise.all(
	include.flatMap(it => Array.fromAsync(files.glob(it)))
)).flat();
for (const filePath of includedFiles) {
	const { dir, base, name } = path.parse(filePath);
	if (!base.endsWith(".d.ts")) {
		const newFilePath = path.format({
			"dir":  dir,
			"name": name,
			"ext":  "js",
		});
		const contents = await files.readFile(filePath, "utf-8");
		const newContents = tsBlankSpace(contents, error => {
			console.log("an error happened, behold:", error);
		});
		await files.writeFile(
			newFilePath,
			newContents.replaceAll(/[ \t]+(?=\r?\n)/g, ""),
			"utf-8",
		);
	}
}
