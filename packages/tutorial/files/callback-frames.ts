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
