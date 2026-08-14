import files        from "node:fs/promises";
import path         from "node:path";
import { Renderer } from "luxscript";
import Hello        from "../components/hello.tsx";
import ThreeHellos  from "../components/three-hellos.tsx";

await files.writeFile(
	path.join(import.meta.dirname, "../../generated/test.json"),
	JSON.stringify(await Renderer.renderSite({
		"hello":        Hello,
		"three-hellos": ThreeHellos,
	})),
);
