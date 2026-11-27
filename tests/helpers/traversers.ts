import Lux from "luxscript";



export class LoggerTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([], "normal");
	}

	run: Lux.TraverserCallback = ({ at, when }) => {
		this.state = [...this.state, `event fired ${when ?? "at"} ${at}`];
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
				case "text":     this.callbacks[at]?.(it); break;
				case "html":     this.callbacks[at]?.(it); break;
				case "doctype":  this.callbacks[at]?.(it); break;
				case "comment":  this.callbacks[at]?.(it); break;
				case "fragment": this.callbacks[at]?.(it); break;
				case "context":  this.callbacks[at]?.(it); break;
				case "atomic":   this.callbacks[at]?.(it); break;
				case "virtual":  this.callbacks[at]?.(it); break;
				default:         return ((_: never) => {})(at);
			}
		}
	}
}
