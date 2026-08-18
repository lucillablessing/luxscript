# the `Traverser` class

`Traverser` is an abstract class provided by luxscript, which is meant to allow you to build custom “reducers” over a luxscript node tree. a class is provided for this purpose rather than a function because the callback for such a function and the associated state management would need to be very complicated. (using a class allows you to have local mutable state because, as it turns out, immutability is not *always* the holy grail.) the built-in internal `Renderer` class, which provides the HTML rendering logic, extends `Traverser`.

the `Traverser` class is generic, in one type parameter which represents the type of the accumulated state. for instance, for HTML rendering, that state is a string, so the `Renderer` class extends `Traverser<string>`.

`Traverser<T>` exposes the following public property:

* `state: T` – the state itself;

and the following protected properties:

* `parentChain: Lux.NodeType[]` – the chain of ancestors of the current node, with the node itself at index 0 and higher ancestors at progressively higher indices;
* `currentNode: Lux.NodeType | undefined` – equivalent to `parentChain[0]`.

it exposes the following constructor:

* `constructor(initialState: T)`,

and the following public method:

* `traverse(children: Lux.Renderable | Lux.Renderable[]): Promise<void>` – given a `Renderable` or an array of them, return a promise that resolves after iterating through all of them and accumulating the state, or rejects if an error occurred. once this promise settles, if it resolved, you can then retrieve the state via the `state` property. (note that the object created with `new LuxTraverser(initialState)` will become “dirty” after calling this method. to traverse another (unrelated) set of nodes, you need to create a new instance.)

the logic of your custom `Traverser` derived class is given through the abstract method `run`:

* `run({ at, when, it }: LuxTraverserCallbackFrame): void | Promise<void>`.

the sole argument of `run`, a so-called `LuxTraverserCallbackFrame`, is a plain JavaScript object containing an easily switch-case-able description of which “event” of node tree traversal is currently being executed. think of it as an alternative to twenty-odd abstract methods corresponding to specific “events”.

* the keys `at` and `when` together specify the “event” type.
* `it` specifies the data associated with the “event” (often, the node currently being processed).
* the state itself isn't provided, since it's accessible through `this.state`.

the logic of `run`, which is allowed to be async, should mutate `this.state` in response to the current “event” and optionally `throw` an error or return a failing promise if an error occurs during traversal.


## `run` events

`run` is invoked with the following possible callback frames:

```ts
type LuxTraverserCallbackFrame = (
	// at the beginning of traversal
	| {
		"at": "start";
	}
	// at the end of traversal
	| {
		"at": "end";
	}
	// at a text node, sending the text content via `it`
	| {
		"at": "text";
		"it": string;
	}
	// at a raw HTML node, sending the raw HTML content via `it.inner.content`
	| {
		"at": "html";
		"it": { inner: { content?: string | undefined } };
	}
	// at an HTML doctype node (`<!doctype html>`),
	// sending the doctype via `it.inner.doctype`
	| {
		"at": "doctype";
		"it": { inner: { doctype?: string | undefined } };
	}
	// at an HTML comment node (`<!-- comment -->`),
	// sending via `it` an interface which exposes the directives and children
	// (see below for details)
	| {
		"at": "comment";
		"it": LuxNodeInterface<"comment">;
	}
	// at a fragment node (`<>…</>`),
	// before the first child ("before"),
	// between every pair of consecutive children ("amidst"),
	// and after the last child ("after"),
	// sending via `it` an interface which exposes the directives and children
	| {
		"at":   "fragment";
		"when": "before" | "amidst" | "after";
		"it":   LuxNodeInterface<"fragment">;
	}
	// at a context node (an internal kind of node created at context layers),
	// before, amidst, and after,
	// sending via `it` an interface which exposes the directives and children
	| {
		"at":   "context";
		"when": "before" | "amidst" | "after";
		"it":   LuxNodeInterface<"context">;
	}
	// at an ‘atomic’ (HTML element) node,
	// before, amidst, and after,
	// sending via `it` an interface which exposes
	// the directives, children, tag (string),
	// and props (object | null | undefined)
	| {
		"at":   "atomic";
		"when": "before" | "amidst" | "after";
		"it":   LuxNodeInterface<"atomic">;
	}
	// at a ‘virtual’ (function component) node,
	// before and after
	// (amidst isn't possible, since a function component can output a
	// different subtree than it's provided),
	// sending via `it` an interface which exposes
	// the directives, children, tag (string),
	// and props (object | null | undefined)
	| {
		"at":   "virtual";
		"when": "before" | "after";
		"it":   LuxNodeInterface<"virtual">;
	}
);
```

for comment, fragment, context, atomic, and virtual nodes, you can get the tag, props, directives, and children via the functions from the `Node` module. for instance, `Node.tag(it)` would give you the tag name of an atomic or virtual node, as a string (and other types of nodes would return the empty string). the return types are:

* `Node.tag(it): string`;
* `Node.props(it): object | null | undefined`;
* `Node.directives(it): <directives object>`;
* `Node.children(it): Lux.Renderable[] | undefined`,

where the directives object (which may be `null` or `undefined`) can be safely passed to the `with*` functions from the `Directives` module to apply changes. if it's not nullish, it optionally contains keys which are directive names, like `_`, and the corresponding values or `undefined`.


## traverser example: printing a list of nodes with their nested indices

a simple example of a traverser that just prints an entire nested node tree with the nodes' numeric indices:

```ts
// tsc/traverser/index-traverser.ts

import Lux, { Node } from "luxscript";


function addressString(indexStack: number[]): string {
	return indexStack.toReversed().map(String).join(".");
}


export default class IndexTraverser extends Lux.Traverser<string> {
	#indexStack: number[] = [0];

	constructor() {
		super("");
	}


	#addAddressString(tag: string): void {
		const address = addressString(this.#indexStack);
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
				this.#goDown(Node.tag(it) || `(${at})`);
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
```
```tsx
// tsc/components/basic-layout.tsx

import Lux, { Doctype } from "luxscript";

const BasicLayout: Lux.Component = (_, lux) => {
	return (
		<>
			<Doctype/>
			<html>
				<head>
					<meta charset="utf-8" />
				</head>
				<body>
					{lux.children}
				</body>
			</html>
		</>
	);
};

export const Example: Lux.Component = () => {
	return <BasicLayout>Hello World!</BasicLayout>;
};

export default BasicLayout;
```
```tsx
// tsc/build/enumerate-nodes.tsx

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
```
```txt
// generated/node-order.txt

0 Example
0.0 BasicLayout
0.0.0 (virtual)
0.0.0.0 (fragment)
0.0.0.0.0 (virtual)
0.0.0.0.0.0 (doctype)
0.0.0.0.1 html
0.0.0.0.1.0 head
0.0.0.0.1.0.0 meta
0.0.0.0.1.1 body
0.0.0.0.1.1.0 (text)
```


## traverser example: footnote order

here's a slightly more complex use case of a custom traverser: to sort footnotes in a blog post by the order they appear in the post.

```json5
// tsc/data/footnotes.json

{
	"context":   "yes, luxscript really supports React-style context! in fact, I used it to make this example!",
	"luxscript": "it calls itself “the minimal SSG”. and that it is, alright.",
	"traverser": "just like the one I'm using to automatically determine the order of footnotes in this post!"
}
```
```ts
// tsc/context/footnote-order-context.ts

import { createContext } from "luxscript";

type FootnoteOrderContext = {
	order: string[];
}

export const {
	use:   useFootnoteOrderContext,
	layer: FootnoteOrderContextLayer,
} = createContext<FootnoteOrderContext>();

export default FootnoteOrderContextLayer;
```
```tsx
// tsc/components/footnote.tsx

import Lux                         from "luxscript";
import { useFootnoteOrderContext } from "../context/footnote-order-context.ts";

namespace Footnote {
	export type Props = {
		name: string;
	};
}

const Footnote: Lux.Component<Footnote.Props> = async ({ name }, lux) => {
	try {
		const { order } = await useFootnoteOrderContext(lux);
		// if this succeeds, we're in the rendering traversal,
		// so we have the order.
		return (
			<sup _="~">
				{"["}
				<a
					id={`footnote-anchor-${name}`}
					href={`#footnote-${name}`}
				>
					{order.indexOf(name)}
				</a>
				{"]"}
			</sup>
		);
	} catch {
		// we're in the traversal that determines the footnote order;
		// we haven't passed any context yet.
		// in this case, just don't do anything.
		return null;
	}
};

export default Footnote;
```
```tsx
// tsc/components/footnotes.tsx

import Lux, { Each }               from "luxscript";
import footnotes                   from "../data/footnotes.json" with { type: "json" };
import { useFootnoteOrderContext } from "../context/footnote-order-context.ts";

const Footnotes: Lux.Component = async (_, lux) => {
	try {
		const { order } = await useFootnoteOrderContext(lux);
		// if that succeeded, we're rendering!
		const footnotesRecord: Record<string, string> = footnotes;
		return (
			<ol>
				<Each in={order}>{({ it: name }) => (
					<li>
						<p _=">">{footnotesRecord[name]}</p>
						<a
							id={`footnote-${name}`}
							href={`#footnote-anchor-${name}`}
						>
							back
						</a>
					</li>
				)}</Each>
			</ol>
		);
	} catch {
		// not rendering. just do nothing
		return null;
	}
};

export default Footnotes;
```
```tsx
// tsc/components/blog-post.tsx

import Lux         from "luxscript";
import BasicLayout from "./basic-layout.tsx";
import Footnote    from "./footnote.tsx";
import Footnotes   from "./footnotes.tsx";

const BlogPost: Lux.Page = () => {
	return (
		<BasicLayout>
			<h1>I recently discovered luxscript, an awesome SSG</h1>
			<p _="=">
				I don't know how I could've gone for so long without
				knowing of the wonders of luxscript!<Footnote name="luxscript" />
			</p>
			<p _="=">
				It's the most minimal little thing ever, and yet
				it can do contexts<Footnote _=">" name="context" />
				and even custom traversers.<Footnote name="traverser" />
			</p>
			<Footnotes/>
		</BasicLayout>
	);
};

export default BlogPost;
```
```ts
// tsc/traverser/footnote-traverser.ts

import Lux, { Node } from "luxscript";

export default class FootnoteTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([]);
	}

	override run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (at === "virtual" && when === "before") {
			const tag = Node.tag(it);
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
```
```tsx
// tsc/components/render-blog-post.tsx

import Lux                       from "luxscript";
import FootnoteOrderContextLayer from "../context/footnote-order-context.ts";
import FootnoteTraverser         from "../traverser/footnote-traverser.ts";
import BlogPost                  from "./blog-post.tsx";

const RenderBlogPost: Lux.Page = async () => {
	const traverser = new FootnoteTraverser();
	await traverser.traverse(<BlogPost/>);
	const footnoteOrder = traverser.state;
	return (
		<FootnoteOrderContextLayer value={{ order: footnoteOrder }}>
			<BlogPost/>
		</FootnoteOrderContextLayer>
	);
};

export default RenderBlogPost;
export { RenderBlogPost as Example };
```
```html
<!-- generated/render-blog-post.html -->

<!doctype html>
<html>
	<head>
		<meta charset="utf-8" />
	</head>
	<body>
		<h1>I recently discovered luxscript, an awesome SSG</h1>
		<p>
			I don't know how I could've gone for so long without knowing of the wonders of luxscript!<sup>[<a id="footnote-anchor-luxscript" href="#footnote-luxscript">0</a>]</sup>
		</p>
		<p>
			It's the most minimal little thing ever, and yet it can do contexts<sup>[<a id="footnote-anchor-context" href="#footnote-context">1</a>]</sup>and even custom traversers.<sup>[<a id="footnote-anchor-traverser" href="#footnote-traverser">2</a>]</sup>
		</p>
		<ol>
			<li>
				<p>it calls itself “the minimal SSG”. and that it is, alright.</p>
				<a id="footnote-luxscript" href="#footnote-anchor-luxscript">back</a>
			</li>
			<li>
				<p>yes, luxscript really supports React-style context! in fact, I used it to make this example!</p>
				<a id="footnote-context" href="#footnote-anchor-context">back</a>
			</li>
			<li>
				<p>just like the one I'm using to automatically determine the order of footnotes in this post!</p>
				<a id="footnote-traverser" href="#footnote-anchor-traverser">back</a>
			</li>
		</ol>
	</body>
</html>
```
