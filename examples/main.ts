import files             from "node:fs/promises";
import path              from "node:path";
import Lux, { Renderer } from "luxscript";



const DIRNAME     = import.meta.dirname;
const TS_GLOB     = path.join(DIRNAME, "tsc/**/*.js");
const TS_DT_GLOB  = path.join(DIRNAME, "tsc-dom-types/**/*.js");
const TS_DTX_GLOB = path.join(DIRNAME, "tsc-dom-types-extended/**/*.js");


await Renderer.runSite(
	Object.fromEntries(
		(await Promise.all([
			...await Array.fromAsync(files.glob(TS_GLOB)),
			...await Array.fromAsync(files.glob(TS_DT_GLOB)),
			...await Array.fromAsync(files.glob(TS_DTX_GLOB)),
		]
		.map<Promise<[string, Lux.Component] | undefined>>(async it => {
			const name   = path.parse(it)["name"];
			const module = await import(it);
			return (
				"Example" in module ?
				[name, module["Example"]] :
				undefined
			);
		})))
		.filter(it => it !== undefined),
	),
	{ "additionalEscapes": { ">": "&gt;" } },
	(name, contents) => {
		const outPath = path.join(DIRNAME, "generated", `${name}.html`);
		return files.writeFile(outPath, contents);
	},
);
