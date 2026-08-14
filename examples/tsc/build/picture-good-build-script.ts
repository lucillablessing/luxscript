import files        from "node:fs/promises";
import path         from "node:path";
import { Renderer } from "luxscript";
import Picture      from "../components/picture.tsx";

await Renderer.runSite({
	"good-picture": Picture,
}, {
	// add the line below to your build script
	"htmlVoidElements": { "source": true },
}, (name, contents) => {
	return files.writeFile(path.join(
		import.meta.dirname,
		`../../generated/${name}.html`,
	), contents);
});
