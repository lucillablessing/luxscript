import files             from "node:fs/promises";
import path              from "node:path";
import Lux, { Renderer } from "luxscript";
import Hello             from "../components/hello.tsx";

await files.writeFile(
	path.join(import.meta.dirname, "../../generated/test.html"),
	await Renderer.render(<Hello/>),
);
