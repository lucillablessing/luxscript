<h1>the <code>Traverser</code> class</h1>
<a href="14-builtin-components.md">❮ previous: built-in components</a> · <a href="../readme.md">home</a> · <a href="16-adding-html-element-typings.md">next: adding HTML element typings ❯</a>
<hr/>
<p>
	<code>Traverser</code> is an abstract class provided by luxscript, which is meant to allow you to build custom “reducers” over a luxscript node tree. a class is provided for this purpose rather than a function because the callback for such a function and the associated state management would need too much complexity. as an example, the built-in internal <code>Treehugger</code> class, which generates a sequence of tokens corresponding to a node tree, extends <code>Traverser</code>.
</p>
<p>
	the <code>Traverser</code> class is generic, in one type parameter which represents the type of the accumulated state. for instance, for the internal <code>Treehugger</code> class, that type is an array of tokens.
</p>
<p>
	<code>Traverser&lt;T&gt;</code> exposes the following public property:
</p>
<ul>
	<li><code>state: T</code> – the state itself;</li>
</ul>
<p>
	and the following protected getters:
</p>
<ul>
	<li><code>currentNode: Lux.NodeType | undefined</code> – the node currently being traversed;</li>
	<li><code>htmlMode: "normal" | "void" | "rawText" | "escapableRawText" | "comment" | "foreign" | "text"</code> – the “HTML mode” the <code>Traverser</code> is currently in. it represents the type of HTML element whose subtree we're currently in. <code>"text"</code> is a special mode which is always active under the <code>&lbrace; documentMode: "text" &rbrace;</code> setting and otherwise never active;</li>
	<li><code>parentChain: Lux.NodeType[]</code> – the chain of ancestors of the current node, with the node itself (i.e. <code>currentNode</code>) at index 0 and higher ancestors at progressively higher indices.</li>
</ul>
<p>
	it exposes the following constructor:
</p>
<ul>
	<li><code>constructor(initialState: T, mode: &lt;typeof htmlMode&gt;)</code>;</li>
</ul>
<p>
	and the following public method:
</p>
<ul>
	<li><code>traverse(children: &lt;typeof what can be passed as children to a JSX node&gt;): Promise&lt;void&gt;</code> – given a <code>Renderable</code>, or array of them, or promise of one, etc., returns a promise that resolves after iterating through all of them and accumulating the state, or rejects if any error occurred during traversal. if it resolved, you can then retrieve the accumulated state by reading the <code>state</code> property. (note that the object created with <code>new LuxTraverser(...)</code>) will become “dirty” with the accumulated state after calling this method. to traverse another (unrelated) set of nodes, you'll need to create a new instance – calling <code>traverse</code> multiple times on the same <code>Traverser</code> would be more like feeding a parser incrementally.)</li>
</ul>
<p>
	the logic of your custom <code>Traverser</code>-derived class is given through the abstract method <code>run</code>:
</p>
<ul>
	<li><code>run(&lbrace; at, when, it &rbrace;: Lux.TraverserCallbackFrame): void | Promise&lt;void&gt;</code>.</li>
</ul>
<p>
	the sole argument of <code>run</code>, a so-called <code>Lux.TraverserCallbackFrame</code>, is a plain JavaScript object containing an easily <code>switch</code>able description of which “event” of node tree traversal is currently happening. think of it as an alternative to twenty-odd abstract methods each corresponding to one specific “event”.
</p>
<ul>
	<li>the keys <code>at</code> and <code>when</code> together specify the “event type”.</li>
	<li><code>it</code> specifies the payload associated with the “event”. often, this is the currently processed node.</li>
	<li>the state itself is accessible through <code>this.state</code>, and so isn't provided here.</li>
</ul>
<p>
	the logic of <code>run</code>, which is allowed to be async, should mutate <code>this.state</code> in response to the current “event” and optionally throw an error or return a rejecting promise to signal that an error has occurred during its traversal.
</p>
<h2><code>run</code> events</h2>
<p>
	<code>run</code> is invoked with the following possible <code>Lux.TraverserCallbackFrame</code>s:
</p>

```ts
import Lux, { Types as T } from "@lux/luxscript";

export type Lux$TraverserCallbackFrame = (
	// at the beginning and end of traversal, respectively
	// (the additional assertion that the fields `when` and `it` are missing
	// in this case is so you can destructure the argument as
	// `{ at, when, it }` without TypeScript complaining)
	| {
		"at":    "start" | "end";
		"when"?: never;
		"it"?:   never;
	}
	// at a text node, sending the text content via `it`
	| {
		"at":    "text";
		"when"?: never;
		"it":    string;
	}
	// at a raw HTML node, sending the raw HTML content via `it.inner.content`
	| {
		"at":    "html";
		"when"?: never;
		"it":    { type: "html", inner: { content?: string | undefined } };
	}
	// at an HTML doctype node (`<!doctype html>`),
	// sending the doctype via `it.inner.doctype`
	| {
		"at":    "doctype";
		"when"?: never;
		"it":    { type: "doctype", inner: { doctype?: string | undefined } };
	}
	// at an HTML comment node (`<!-- comment -->`),
	// before the first child ("before"),
	// between every pair of consecutive children ("amidst"),
	// and after the last child ("after"),
	// sending via `it` an interface which exposes the directives and children
	// (see below for details)
	| {
		"at":   "comment";
		"when": "before" | "amidst" | "after";
		"it":   Lux.NodeType<"comment">;
	}
	// at a fragment node (`<>…</>`),
	// before the first child ("before"),
	// between every pair of consecutive children ("amidst"),
	// and after the last child ("after"),
	// sending via `it` an interface which exposes the directives and children
	| {
		"at":   "fragment";
		"when": "before" | "amidst" | "after";
		"it":   Lux.NodeType<"fragment">;
	}
	// at a context node (an internal kind of node created at context layers),
	// before, amidst, and after,
	// sending via `it` an interface which exposes the directives and children
	| {
		"at":   "context";
		"when": "before" | "amidst" | "after";
		"it":   Lux.NodeType<"context">;
	}
	// at an ‘atomic’ (HTML element) node,
	// before, amidst, and after,
	// sending via `it` an interface which exposes
	// the directives, children, tag (string),
	// and props (object | null | undefined)
	| {
		"at":   "atomic";
		"when": "before" | "amidst" | "after";
		"it":   Lux.NodeType<"atomic">;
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
		"it":   Lux.NodeType<"virtual">;
	}
);

// a check that the type defined above really is the same as
// the type exported from Lux
export type _ = T.Ignore<
	T.AssertExtends<Lux$TraverserCallbackFrame, Lux.TraverserCallbackFrame>,
	T.AssertExtends<Lux.TraverserCallbackFrame, Lux$TraverserCallbackFrame>
>;
```
<p>
	for comment, fragment, context, atomic, and virtual nodes, you can get the tag, props, directives, and children via the functions from the <code>Node</code> module. for instance, <code>Node.tagName</code> would give you the tag name of an atomic or virtual node, as a string (other types of nodes would return the empty string). the <code>Node</code> functions along with their return types are given below:
</p>
<ul>
	<li><code>Node.tag(it): string | Function</code>;</li>
	<li><code>Node.tagName(it): string</code>;</li>
	<li><code>Node.props(it): object | null | undefined</code>;</li>
	<li><code>Node.directives(it): &lt;directives object&gt; | null | undefined</code>;</li>
	<li><code>Node.children(it): Lux.Renderable[] | undefined</code>,</li>
</ul>
<p>
	where the return type of <code>Node.directives</code> (even if it is <code>null</code> or <code>undefined</code>) can always be safely passed to the <code>with*</code> functions from the <code>Directives</code> module to apply changes.
</p>
<h2>traverser example: node indices</h2>
<p>
	here's a simple example of a traverser that just prints an entire nested node tree with the nodes' numeric indices:
</p>

```ts
// ../examples/traverser/index-traverser.ts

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
```
<p>
	to test it, we'll apply it to the <code>BasicLayout</code> component:
</p>

```tsx
// ../examples/basic-layout.tsx

import Lux, { Doctype } from "@lux/luxscript";

export const BasicLayout: Lux.Component = (_, lux) => {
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

const Example: Lux.Component = () => {
	return <BasicLayout>Hello World!</BasicLayout>;
};

export default Example;
```
<p>
	here's the result:
</p>

```ts
import { $ }          from "@lux/luxscript";
import IndexTraverser from "../traverser/index-traverser.ts";
import BasicLayout    from "../basic-layout.tsx";

const traverser = new IndexTraverser();
await traverser.traverse($(BasicLayout, null));
export default traverser.state;
```
```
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
<h2>traverser example: footnote order</h2>
<p>
	here's a practical example of a custom traverser! let's say you have a blog post in which you want to map footnotes to string keys, but still want to render them with numbers in the order they appear in the post. to achieve this, you can traverse the post twice: once with a custom traverser that ‘scans’ the post for all footnotes and accumulates their order as it goes, and then the second time actually rendering it, with the information about their order passed via a context.
</p>
<p>
	we start by declaring the context that the footnote order will go in. it's just a simple object that stores the order as an array of footnote keys under its <code>order</code> property.
</p>

```ts
// ../examples/context/footnote-order-context.ts

import { createContext } from "@lux/luxscript";

type FootnoteOrderContext = {
	"order": string[];
};

export const {
	use:   useFootnoteOrderContext,
	layer: FootnoteOrderContextLayer,
} = createContext<FootnoteOrderContext>("footnoteOrder");

export default FootnoteOrderContextLayer;
```
<p>
	the <code>&lt;Footnote/&gt;</code> component renders a single footnote inline in text, by writing its index in the order of all footnotes between square brackets in a superscript. it short-circuits to do nothing during the traversal in which we find the order to begin with.
</p>

```tsx
// ../examples/footnote.tsx

import Lux                         from "@lux/luxscript";
import { useFootnoteOrderContext } from "./context/footnote-order-context.ts";

namespace Footnote {
	export type Props = {
		"name": string;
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
				<a id={`footnote-anchor-${name}`} href={`#footnote-${name}`}>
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
<p>
	the <code>&lt;Footnotes/&gt;</code> component renders the list of footnote references on the bottom of the blog post, again by taking the order and sorting the footnotes by that order. it also short-circuits during the first traversal.
</p>

```tsx
// ../examples/footnotes.tsx

import Lux, { Each }               from "@lux/luxscript";
import { useFootnoteOrderContext } from "./context/footnote-order-context.ts";

namespace Footnotes {
	export type Props = {
		"namely": Record<string, string>;
	};
}

const Footnotes: Lux.Component<Footnotes.Props> = async ({
	"namely": footnotes,
}, lux) => {
	try {
		const { order } = await useFootnoteOrderContext(lux);
		// if that succeeded, we're rendering!
		return (
			<section>
				<h2>footnotes</h2>
				<ol>
					<Each in={order}>{({ "it": name }) => (
						<li>
							<p _=">">{footnotes[name]}</p>
							<a
								id={`footnote-${name}`}
								href={`#footnote-anchor-${name}`}
							>
								back
							</a>
						</li>
					)}</Each>
				</ol>
			</section>
		);
	} catch {
		// not rendering. just do nothing
		return null;
	}
};

export default Footnotes;
```
<p>
	here's the blog post we'll be rendering:
</p>

```tsx
// ../examples/blog-post.tsx

import Lux             from "@lux/luxscript";
import { BasicLayout } from "./basic-layout.tsx";
import Footnote        from "./footnote.tsx";
import Footnotes       from "./footnotes.tsx";

const BlogPost: Lux.Page = () => {
	return (
		<BasicLayout>
			<h1>I recently made luxscript, a silly SSG</h1>
			<p _="=">
				I spent the majority of 2026 working on a single project, a
				silly little SSG I call luxscript.<Footnote name="luxscript" />
			</p>
			<p _="=">
				I wanted to ensure it has all the features I'd need to make a
				personal website with it, so it can do things like
				contexts<Footnote name="context" /> and even custom
				traversers.<Footnote name="traverser" />
			</p>
			<Footnotes namely={footnotes} />
		</BasicLayout>
	);
};

const footnotes: Record<string, string> = {
	"context": (
		"yes, luxscript really supports React-style context! " +
		"in fact, I used it to make this example!"
	),
	"luxscript": (
		"it calls itself “the minimal SSG”. is it really one? " +
		"I have no clue."
	),
	"traverser": (
		"just like the one I'm using to automatically determine " +
		"the order of footnotes in this post! how meta!"
	),
} as const;

export default BlogPost;
```
<p>
	now we can define the custom traverser that will go through the blog post to figure out the footnote order. it will go through each node and, if it's a <code>&lt;Footnote/&gt;</code> component, read its <code>name</code> prop to add it to a list of all footnotes in order.
</p>

```ts
// ../examples/traverser/footnote-traverser.ts

import Lux, { Node } from "@lux/luxscript";
import Footnote      from "../footnote.tsx";

export default class FootnoteTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([]);
	}

	override run: Lux.TraverserCallback = ({ at, when, it }) => {
		if (
			at   === "virtual" &&
			when === "before"  &&
			Node.tag(it) === Footnote
		) {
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
```
<p>
	finally, here is the result!
</p>

```tsx
// ../examples/render-blog-post.tsx

import Lux                       from "@lux/luxscript";
import FootnoteOrderContextLayer from "./context/footnote-order-context.ts";
import FootnoteTraverser         from "./traverser/footnote-traverser.ts";
import BlogPost                  from "./blog-post.tsx";

const RenderBlogPost: Lux.Page = async () => {
	const traverser = new FootnoteTraverser();
	await traverser.traverse(<BlogPost/>);
	const footnoteOrder = traverser.state;
	return (
		<FootnoteOrderContextLayer value={{ "order": footnoteOrder }}>
			<BlogPost/>
		</FootnoteOrderContextLayer>
	);
};

export default RenderBlogPost;
```
```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8" />
	</head>
	<body>
		<h1>I recently made luxscript, a silly SSG</h1>
		<p>
			I spent the majority of 2026 working on a single project, a silly little SSG I call luxscript.<sup>[<a id="footnote-anchor-luxscript" href="#footnote-luxscript">0</a>]</sup>
		</p>
		<p>
			I wanted to ensure it has all the features I'd need to make a personal website with it, so it can do things like contexts<sup>[<a id="footnote-anchor-context" href="#footnote-context">1</a>]</sup> and even custom traversers.<sup>[<a id="footnote-anchor-traverser" href="#footnote-traverser">2</a>]</sup>
		</p>
		<section>
			<h2>footnotes</h2>
			<ol>
				<li>
					<p>it calls itself “the minimal SSG”. is it really one? I have no clue.</p>
					<a id="footnote-luxscript" href="#footnote-anchor-luxscript">back</a>
				</li>
				<li>
					<p>yes, luxscript really supports React-style context! in fact, I used it to make this example!</p>
					<a id="footnote-context" href="#footnote-anchor-context">back</a>
				</li>
				<li>
					<p>just like the one I'm using to automatically determine the order of footnotes in this post! how meta!</p>
					<a id="footnote-traverser" href="#footnote-anchor-traverser">back</a>
				</li>
			</ol>
		</section>
	</body>
</html>
```
<hr/>
<a href="14-builtin-components.md">❮ previous: built-in components</a> · <a href="../readme.md">home</a> · <a href="16-adding-html-element-typings.md">next: adding HTML element typings ❯</a>
