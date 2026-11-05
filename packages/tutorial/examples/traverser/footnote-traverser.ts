import Lux, { Node } from "luxscript";
import Footnote      from "../footnote.tsx";

export default class FootnoteTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([]);
	}

	override run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (at === "virtual" && when === "before") {
			if (Node.tag(it) === Footnote) {
				const props = Node.props(it);
				if (
					// necessary for TypeScript to be so thorough.
					// if TypeScript was less of a pain, you could write this
					// as simply `typeof props?.["name"] === "string"` to test
					// for everything in one line
					props != null &&
					"name" in props &&
					typeof props["name"] === "string"
				) {
					this.state = [...this.state, props["name"]];
				}
			}
		}
	}
}
