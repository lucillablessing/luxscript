import Lux, { Node } from "luxscript";

export default class FootnoteTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([]);
	}

	override run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (at === "virtual" && when === "before") {
			const tag = Node.tagName(it);
			if (tag === "Footnote") {
				const props = Node.props(it);
				if (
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
