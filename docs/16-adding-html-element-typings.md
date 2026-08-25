# adding HTML element typings

some frontend frameworks ship with type definitions for HTML elements themselves: they specify, in the form of TypeScript types, what attributes can go on what HTML tags and what values they can take. this can go a long way towards ensuring the HTML validity of your project.

if you're using TypeScript in your own project, luxscript supports an additional compatibility with such HTML-element-level type definitions. it very much does not come with such type definitions itself (that would be very much against its goals of being resistant to changes in the HTML spec), but it does let you plug in such definitions from another source. an example of an npm package with such typings is [dom-types](https://www.npmjs.com/package/dom-types), which we'll be using in this chapter's examples.

to opt in to this feature, you need a TypeScript object type (or interface) whose keys are allowed HTML tags, and whose value for each key is the type of an attribute object for that HTML tag. for instance, such a type could look like this:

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

(since very few attributes are *required* on HTML elements – `<img/>`'s `src` and `alt` being two examples – you'll mostly see *optional* keys in such a type. in fact, it's recommended to have *exclusively* optional keys, even for attributes it makes no sense to leave out, since this guarantees that (wrappers of) HTML elements are always valid Picoparser components.)

once you have such a type (for instance, in dom-types as of version 1.1.5, this would be the `DOMAttributesBy` type), the following shibboleth performed in any TypeScript file that's part of your project will do the magic:

```ts
// tsc-dom-types/types.ts

import Lux           from "luxscript";
import * as DOMTypes from "dom-types/native";

declare module "luxscript" {
	interface IntrinsicElements extends Lux.DeclareIntrinsicElements<DOMTypes.DOMAttributesBy> {}
}
```

in other words, wrap that special type in `Lux.DeclareIntrinsicElements`, then `declare` that luxscript's `IntrinsicElements` `interface` `extends` that.

and lo and behold, your HTML elements and their attributes are now properly typed! (in the examples below, I'm using `@ts-expect-error` pragma comments to annotate where TypeScript would report errors. if not for them, the above code would not compile. but if we *didn't* have HTML element typings active, it wouldn't compile as-is either, because then the `@ts-expect-error` would expect an error but get none. I spliced up the code into so many lines intentionally to maximize the specificity of `@ts-expect-error`, which only catches errors on the immediately next line. in these examples, it's not the generated HTML so much that matters, rather the placement of these `@ts-expect-error` comments.)

```tsx
// tsc-dom-types/components/html-types.tsx

import Lux from "luxscript";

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
export { HtmlTypes as Example };
```

it also works in non-JSX:

```ts
// tsc-dom-types/components/html-types-no-jsx.ts

import Lux, { $ } from "luxscript";

const HtmlTypes: Lux.Component = () => {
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

export default HtmlTypes;
export { HtmlTypes as Example };
```


## custom elements, custom attributes

the pair of curly braces after `interface ... extends ...` is there for a reason: you can extend the interface even further with your own additions. this is useful if you want to use custom HTML elements in your project, for example.

you can also add custom attributes that should be available on *all* HTML elements provided by your typing library, by passing them as the second type parameter to `Lux.DeclareIntrinsicElements`. this is for if you want to use nonstandard attributes such as the `_` attribute of [hyperscript](https://hyperscript.org/) ([which you'd need to write as `__`, remember?](./04-directives.md)) or the `hx-*` attributes of [htmx](https://htmx.org/).

here's an example that does both of these:

```ts
// tsc-dom-types-extended/types.ts

import Lux           from "luxscript";
import * as DOMTypes from "dom-types/native";

type CustomAttributes = {
	"__"?: string;
};

declare module "luxscript" {
	interface IntrinsicElements extends Lux.DeclareIntrinsicElements<DOMTypes.DOMAttributesBy, CustomAttributes> {
		"custom-element": CustomAttributes & {
			"shadow"?: boolean;
		};
	}
}
```

and here are examples of it in action! custom elements:

```tsx
// tsc-dom-types-extended/components/custom-element.tsx

import Lux from "luxscript";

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
export { CustomElementExample as Example };
```
```ts
// tsc-dom-types-extended/components/custom-element-no-jsx.ts

import Lux, { $ } from "luxscript";

const CustomElementExample: Lux.Component = () => {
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

export default CustomElementExample;
export { CustomElementExample as Example };
```

and custom attributes:

```tsx
// tsc-dom-types-extended/components/custom-attributes.tsx

import Lux from "luxscript";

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
export { CustomAttributeExample as Example };
```
```ts
// tsc-dom-types-extended/components/custom-attributes-no-jsx.ts

import Lux, { $ } from "luxscript";

const CustomAttributeExample: Lux.Component = () => {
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

export default CustomAttributeExample;
export { CustomAttributeExample as Example };
```
