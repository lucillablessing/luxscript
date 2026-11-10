import files        from "node:fs/promises";
import path         from "node:path/posix";
import { Renderer } from "luxscript";
import Hello        from "../hello.tsx";

await Renderer.runSite(
	{ "hello": Hello },
	{ /* render settings */ },
	(name, contents) => files.writeFile(
		path.resolve(import.meta.dirname, "..", `${name}.html`),
		contents,
	),
);
