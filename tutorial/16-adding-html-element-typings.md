<h1>adding HTML element typings</h1>
<a href="15-the-traverser-class.md">❮ previous: the <code>Traverser</code> class</a> · <a href="../readme.md">home</a> · <a href="17-recipes.md">next: recipes ❯</a>
<hr/>
<p>
	some frontend frameworks ship with type definitions with HTML elements themselves: they specify, in the form of TypeScript types, what attributes can go on what HTML tags and what values they can take if so. this can go a long way towards ensuring the HTML validity of your project.
</p>
<p>
	if you're using TypeScript in your own project, luxscript supports an additional compatibility with such HTML-element-level type definitions. it very much does not come with such type definitions itself (that would be very much against its goals of being small and resistant to changes in the HTML spec), but it <em>does</em> let you plug in such definitions from another source. an example of an npm package of such typings is <a href="https://www.npmjs.com/package/dom-types">dom-types</a>, which we'll be using in this chapter's examples.
</p>
<p>
	to opt in to this feature, you need a TypeScript object type (or interface) whose keys are allowed HTML tags, and whose value for each key is the type of an attribute object for that HTML tag; such an object has allowed attribute names as keys and the types they can take as values. for instance, such a type could look like this:
</p>

```ts
export type IntrinsicAttributes = {
	"a": {
		"href"?:   string;
		"target"?: string;
	};
	"progress": {
		"max"?:   string | number;
		"value"?: string | number;
	};
	// ...and more
};
```
<p>
	for instance, in dom-types as of version 1.1.5, such a type is the <code>DOMAttributesBy</code> type.
</p>
<p>
	(since very few attributes are <em>required</em> on HTML elements – <code>&lt;img/&gt;</code>'s <code>src</code> and <code>alt</code> being two examples – you'll mostly see <em>optional</em> keys in such a type. in fact, it's recommended to have <em>exclusively</em> optional keys, even for attributes it makes no sense to leave out, since this guarantees that (wrappers of) HTML elements are always valid Picoparser components.)
</p>
<p>
	once you have such a type, the following shibboleth performed in any TypeScript file that's part of your project will do the magic:
</p>

```ts
import Lux           from "@lux/luxscript";
import * as DOMTypes from "dom-types/native";

declare module "@lux/luxscript" {
	interface IntrinsicElements extends Lux.DeclareIntrinsicElements<DOMTypes.DOMAttributesBy> {}
}
```
<p>
	in other words, wrap that special type in <code>Lux.DeclareIntrinsicElements</code>, then <code>declare</code> that luxscript's <code>IntrinsicElements</code> <code>interface</code> <code>extends</code> that. and lo and behold, your HTML elements and their attributes are now properly typed!
</p>
<p>
	(in the examples below, I'm using <code>@ts-expect-error</code> pragma comments to annotate where TypeScript would report errors. if not for them, the above code would not compile. but if we <em>didn't</em> have HTML element typings active, it wouldn't compile as-is either, because then the <code>@ts-expect-error</code> would expect an error but get none. I spliced up the code into so many lines intentionally to maximize the specificity of <code>@ts-expect-error</code>, which only ‘catches’ errors on the immediately next line. in these examples, it's not the generated HTML so much that matters, rather the placement of these <code>@ts-expect-error</code> pragmas.)
</p>

```tsx
// ../examples/html-types.tsx

import Lux from "@lux/luxscript";

const HtmlTypes: Lux.Component = () => {
	return (
		<>
			<a href="/">Back to home page</a>
			{/* rejects undefined elements */}
			{/* @ts-expect-error */}
			<aaaaa/>
			<a
				// rejects undefined attributes
				// @ts-expect-error
				hrefffff="/"
			>
				Wrong attribute
			</a>
			<a
				// rejects attributes with wrong types
				// @ts-expect-error
				href={25}
			/>
		</>
	);
};

export default HtmlTypes;
```
<p>
	it also works in non-JSX:
</p>

```ts
// ../examples/jsxless/html-types.ts

import Lux, { $ } from "@lux/luxscript";

const HtmlTypesJsxless: Lux.Component = () => {
	return $("", null,
		$("a", { "href": "/" }, "Back to home page"),
		// rejects undefined elements
		// @ts-expect-error
		$("aaaaa", null),
		$(
			"a",
			{
				// rejects undefined attributes
				// @ts-expect-error
				"hrefffff":
				"/",
			},
			"Wrong attribute",
		),
		$(
			// rejects attributes with wrong types
			// @ts-expect-error
			"a",
			{
				"href":
				25,
			},
		),
	);
};

export default HtmlTypesJsxless;
```
<h2>custom elements, custom attributes</h2>
<p>
	the pair of curly braces after <code>interface ... extends ...</code> is there for a reason: you can extend the interface even further with your own additions. this is useful if you want to use custom HTML elements in your project, for example.
</p>
<p>
	you can also add custom attributes that should be available on <em>all</em> HTML elements provided by your typing library, by passing them as the second type parameter to <code>Lux.DeclareIntrinsicElements</code>. this is for if you want to use nonstandard attributes such as the <code>_</code> attribute of <a href="https://hyperscript.org">hyperscript</a> <a href="14-builtin-components.md">which you'd need to write as <code>__</code>, remember?</a> or the <code>hx-*</code> attributes of <a href="https://htmx.org">htmx</a>.
</p>
<p>
	here's an example that does both of these:
</p>

```ts
import Lux           from "@lux/luxscript";
import * as DOMTypes from "dom-types/native";

type CustomAttributes = {
	"__"?: string;
};

declare module "@lux/luxscript" {
	interface IntrinsicElements extends Lux.DeclareIntrinsicElements<DOMTypes.DOMAttributesBy, CustomAttributes> {
		"custom-element": CustomAttributes & {
			"shadow"?: boolean;
		};
	}
}
```
<p>
	and here are examples of it in action! custom elements in JSX:
</p>

```tsx
// ../examples/custom-elements.tsx

import Lux from "@lux/luxscript";

const CustomElementExample: Lux.Component = () => {
	return (
		<>
			{/* our custom element is recognized! */}
			<custom-element />
			<custom-element shadow />
			<custom-element shadow={false} />
			{/* rejects undefined custom elements */}
			{/* @ts-expect-error */}
			<undefined-custom-element />
			<custom-element
				// rejects undefined attributes
				// @ts-expect-error
				shade
			/>
			<custom-element
				// rejects attributes with wrong types
				// @ts-expect-error
				shadow="true"
			/>
		</>
	);
};

export default CustomElementExample;
```
<p>
	custom elements in non-JSX:
</p>

```ts
// ../examples/jsxless/custom-elements.ts

import Lux, { $ } from "@lux/luxscript";

const CustomElementExampleJsxless: Lux.Component = () => {
	return $("", null,
		// our custom element is recognized!
		$("custom-element", null),
		$("custom-element", { "shadow": true }),
		$("custom-element", { "shadow": false }),
		// rejects undefined custom elements
		// @ts-expect-error
		$("undefined-custom-element", null),
		$(
			"custom-element",
			{
				// rejects undefined attributes
				// @ts-expect-error
				"shade":
				true,
			},
		),
		$(
			// rejects attributes with wrong types
			// @ts-expect-error
			"custom-element",
			{
				"shadow":
				"true",
			},
		),
	);
};

export default CustomElementExampleJsxless;
```
<p>
	custom attributes in JSX:
</p>

```tsx
// ../examples/custom-attributes.tsx

import Lux from "@lux/luxscript";

const CustomAttributeExample: Lux.Component = () => {
	return (
		<>
			{/* our custom attributes are recognized! */}
			<button __="on click toggle .test on me">
				some hyperscript code!
			</button>
			<p
				_="="
				// undefined custom attributes are still bad
				// @ts-expect-error
				undefinedattribute="bad"
			>
				this will be reported as long as it's
				JavaScript-identifier shaped
			</p>
			<p _="=" undefined-attribute="bad">
				this is, sadly, okay
				because <code>undefined-attribute</code>
				isn't a JavaScript identifier
			</p>
			<button
				// attributes with wrong types are still bad
				// @ts-expect-error
				__={false}
			>
				what am I supposed to do?
			</button>
		</>
	);
};

export default CustomAttributeExample;
```
<p>
	and custom attributes in non-JSX:
</p>

```ts
// ../examples/jsxless/custom-attributes.ts

import Lux, { $ } from "@lux/luxscript";

const CustomAttributeExampleJsxless: Lux.Component = () => {
	return $("", null,
		// our custom attributes are recognized!
		$("button", { "__": "on click toggle .test on me" },
			"some hyperscript code!",
		),
		$(
			"p",
			{
				"_":
				"=",
				// undefined custom attributes are still bad
				// @ts-expect-error
				"undefinedattribute":
				"bad",
			},
			"this will be reported",
		),
		$(
			"p",
			{
				"_":
				"=",
				// unlike in JSX, these will be reported too!
				// @ts-expect-error
				"undefined-attribute":
				"bad",
			},
			"this will also be reported!"
		),
		$(
			// attributes with wrong types are still bad
			// @ts-expect-error
			"button",
			{
				"__":
				false,
			},
			"what am I supposed to do?",
		),
	);
};

export default CustomAttributeExampleJsxless;
```
<hr/>
<a href="15-the-traverser-class.md">❮ previous: the <code>Traverser</code> class</a> · <a href="../readme.md">home</a> · <a href="17-recipes.md">next: recipes ❯</a>
