import files                      from "node:fs/promises";
import path                       from "node:path";
import Lux                        from "luxscript";
import IndexTraverser             from "../traverser/index-traverser.ts";
import { Example as BasicLayout } from "../components/basic-layout.tsx";


const traverser = new IndexTraverser();
await traverser.traverse(<BasicLayout/>);
await files.writeFile(
	path.join(import.meta.dirname, "../../generated/node-order.txt"),
	traverser.state,
);
