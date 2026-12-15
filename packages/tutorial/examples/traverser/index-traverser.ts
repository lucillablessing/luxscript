import Lux, { Node } from "@lux/luxscript";

export default class IndexTraverser extends Lux.Traverser<string> {
	#indexStack: number[] = [0];

	constructor() {
		// same as `super("", "normal");`
		super("");
	}


	static #addressString(indexStack: number[]): string {
		return indexStack.toReversed().map(String).join(".");
	}


	#addAddressString(tag: string): void {
		const address = IndexTraverser.#addressString(this.#indexStack);
		this.state += `${address} ${tag}\n`;
	}


	#goForward(tag: string): void {
		if (tag !== "") {
			this.#addAddressString(tag);
		}
		const lastIndex = this.#indexStack[0] ?? 0;
		this.#indexStack = this.#indexStack.with(0, lastIndex + 1);
	}


	#goDown(tag: string): void {
		this.#addAddressString(tag);
		this.#indexStack = [0, ...this.#indexStack];
	}


	#goUp(): void {
		const [, ...indexStackTail] = this.#indexStack;
		this.#indexStack = indexStackTail;
	}


	override run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (at !== "start" && at !== "end") {
			if (when === "before") {
				this.#goDown(Node.tagName(it) || `(${at})`);
			} else if (when === "amidst") {
				this.#goForward("");
			} else if (when === "after") {
				this.#goUp();
			} else {
				this.#goForward(`(${at})`);
			}
		}
	}
}
