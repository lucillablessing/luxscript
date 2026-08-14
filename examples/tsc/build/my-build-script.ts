import files        from "node:fs/promises";
import path         from "node:path";
import { Renderer } from "luxscript";
import Hello        from "../components/hello.tsx";

await Renderer.runSite({
	"hello-my-dear": Hello,
}, {
	/* settings */
}, (name, contents) => {
	return files.writeFile(path.join(
		import.meta.dirname,
		`../../generated/${name}.html`,
	), contents);
});
