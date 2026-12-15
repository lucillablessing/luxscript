import { Renderer } from "@lux/luxscript";
import Hello        from "../hello.tsx";
import ThreeHellos  from "../three-hellos.tsx";

export default JSON.stringify(await Renderer.renderSite({
	"hello":        Hello,
	"three-hellos": ThreeHellos,
}), null, "\t");
