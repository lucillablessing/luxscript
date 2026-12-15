import { $ }          from "@lux/luxscript";
import IndexTraverser from "../traverser/index-traverser.ts";
import BasicLayout    from "../basic-layout.tsx";

const traverser = new IndexTraverser();
await traverser.traverse($(BasicLayout, null));
export default traverser.state;
