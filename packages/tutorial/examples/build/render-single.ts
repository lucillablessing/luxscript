import { $, Renderer } from "luxscript";
import Hello           from "../hello.tsx";

export default await Renderer.render($(Hello, null));
