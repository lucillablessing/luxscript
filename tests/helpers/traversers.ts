import Lux, { Node }   from "@lux/luxscript";
import { AlignableH2 } from "../components/traverser.tsx";



export class FakeHeadingAlignerTraverser extends Lux.Traverser<(
	Map<string, "left" | "right">
)> {
	currentPosition: "left" | "right" = "left";

	constructor() {
		super(new Map(), "normal");
	}

	run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (
			at   === "virtual" &&
			when === "before"  &&
			Node.tag(it) === AlignableH2
		) {
			const children = Node.children(it);
			if (children != null) {
				const key = children.map(String).join("");
				this.state = new Map([
					...this.state,
					[key, this.currentPosition],
				]);
				this.currentPosition = (
					this.currentPosition === "left" ?
					"right" :
					"left"
				);
			}
		}
	};
}


export class FakeTocTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([], "normal");
	}

	run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (
			at   === "atomic" &&
			when === "before" &&
			Node.tag(it) === "h2"
		) {
			const children = Node.children(it);
			if (children != null) {
				const key = children.map(String).join("");
				this.state = [...this.state, key];
			}
		}
	};
}


export class HtmlModeTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([], "normal");
	}

	run: Lux.TraverserCallback = ({ at, when }) => {
		if (
			at !== "start" &&
			at !== "end"   &&
			(when == null || when === "before")
		) {
			this.state = [...this.state, this.htmlMode];
		}
	};
}


export class LoggerTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([], "normal");
	}

	run: Lux.TraverserCallback = ({ at, when }) => {
		this.state = [...this.state, `event fired ${when ?? "at"} ${at}`];
	};
}


export class NodeNamerTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([], "normal");
	}

	run: Lux.TraverserCallback = ({ at, when }) => {
		if (
			at !== "start" &&
			at !== "end"   &&
			(when == null || when === "before")
		) {
			const currentNode = this.currentNode;
			if (currentNode != null && currentNode.type === at) {
				this.state = [
					...this.state,
					`${currentNode.type} ${Node.tagName(currentNode)}`,
				];
			}
		}
	};
}


export class SpyTraverser extends Lux.Traverser<void> {
	callbacks: {
		[
			K in Extract<
				Lux.TraverserCallbackFrame,
				{ "it": unknown }
			>["at"]
		]?: (
			node: (Lux.TraverserCallbackFrame & { "at": K })["it"],
		) => unknown;
	};

	constructor(callbacks: SpyTraverser["callbacks"]) {
		super(undefined, "normal");
		this.callbacks = callbacks;
	}

	run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (it !== undefined && (when === "before" || when === undefined)) {
			switch (at) {
				// can't do this without the switch statement,
				// TypeScript isn't strong enough to handle it then :(
				case "text":     this.callbacks[at]?.(it); break;
				case "html":     this.callbacks[at]?.(it); break;
				case "doctype":  this.callbacks[at]?.(it); break;
				case "comment":  this.callbacks[at]?.(it); break;
				case "fragment": this.callbacks[at]?.(it); break;
				case "context":  this.callbacks[at]?.(it); break;
				case "atomic":   this.callbacks[at]?.(it); break;
				case "virtual":  this.callbacks[at]?.(it); break;
				//               return unreachable(at);
				default:         return ((_: never) => {})(at);
			}
		}
	};
}
