# using luxscript without JSX

up to this point, all luxscript examples in this documentation were written in JSX. but JSX is just a syntax extension that transpiles to plain JavaScript, so it's possible to use luxscript without JSX. this is useful if you want to avoid needing a transpilation step – for instance, [Node.js supports executing `.ts` files](https://nodejs.org/api/typescript.html#type-stripping) out of the box by type stripping, but not `.tsx` files.

for this, you ought to know what JSX transpiles to. a JSX expression such as the following:

```tsx
// tsc/components/basic-link.tsx

import Lux from "luxscript";

const BasicLink: Lux.Component = () => {
	return <a href="/">Back to home</a>;
};

export default BasicLink;
export { BasicLink as Example };
```

transpiles exactly to this:

```js
// tsc/components/basic-link.js

import Lux from "luxscript";
const BasicLink = () => {
    return Lux.createElement("a", { href: "/" }, "Back to home");
};
export default BasicLink;
export { BasicLink as Example };
```

(that's why TypeScript requires you import `Lux` when using JSX even if there are no references to the name `Lux` in the file.)

more specifically, a JSX node transpiles to a call to a so-called *element factory* (here called `Lux.createElement`), with the following arguments:

* the first argument to the element factory is the *tag*, which is a string in the case of lowercase element names (as in the example above: `<a/>` becomes `"a"`) and the variable itself in the case of uppercase element names (so `<Component/>` would become `Component`, not `"Component"`).
	* the tag can actually also be a sequence of identifiers separated by periods. those cases will also transpile to variable references rather than strings, even if they're not in uppercase: `<tag.name/>` will transpile to a factory call with `tag.name`, not `"tag.name"`, as the tag.
	* JSX fragments (`<>`…`</>`) are just JSX nodes with an implicit `Lux.Fragment` tag (equivalent to `<Lux.Fragment>`…`</Lux.Fragment>`), so they transpile to a factory call with `Lux.Fragment` as the tag.
	* if you recall, `Lux.Fragment` is also known as `_`, so you can also write `<_>`…`</_>`, which transpiles to a factory call with `_` as the tag.
* the second argument is usually the object of all passed attributes or props (as written in the JSX, so including potential directives, and not including `$$`).
	* however, if no props were given, `null` will be passed instead of an empty object literal. this is probably an optimization to avoid pointlessly allocating too many empty objects.
	* JSX transpilation will always generate this `null`, even for nullary (heh) function components. conversely, TypeScript will complain if you don't include it in “handwritten” non-JSX.
* any arguments after that are variadic: those are the children of the node. they can be other nodes, or strings, or anything else that [can be passed as children to JSX](./03-passing-children.md#children-types).

this is all you need to know to use luxscript without JSX!

as you've seen in the [Picoparser section on forwarded components](./08-picoparser.md#the-forward-function), the element factory is also available under the named import `$`. this name is recommended over `Lux.createElement` for “handwritten” non-JSX uses of luxscript.

here's a basic example, a rewrite of the `BasicLayout` component from [the section on passing children](./03-passing-children.md) in the non-JSX style:

```ts
// tsc/components/basic-layout-no-jsx.ts

import Lux, { $, Doctype, Fragment } from "luxscript";

const BasicLayoutNoJsx: Lux.Component = (_, lux) => {
	return $(Fragment, null,
		$(Doctype, null),
		$("html", null,
			$("head", null,
				$("meta", { "charset": "utf-8" }),
			),
			$("body", null,
				lux.children,
			),
		),
	);
};

export const Example: Lux.Component = () => {
	return $(BasicLayoutNoJsx, null, "Hello World!");
};

export default BasicLayoutNoJsx;
```
```html
<!-- generated/basic-layout-no-jsx.html -->

<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8" />
	</head>
	<body>Hello World!</body>
</html>
```


## special tags

when you're working with non-JSX, the tag type (the type of things you can pass as the first argument to `$`/`Lux.createElement`) is actually even wider than just non-empty strings or function components. (but *pssst*, don't tell TypeScript; non-empty strings and function components are the only things *JSX* would allow you to pass there!)

* you can pass an *empty* string as the tag to make a fragment, instead of `Lux.Fragment`. this makes for a nice parallelism to the `<>`…`</>` syntax sugar.
* you can also pass special “magic keys” as the tag to make other special types of nodes. these “magic keys” are opaque JavaScript objects, with special Symbols as keys and values. you can't make them yourself, but you can import them:
	* passing `$comment` as the tag makes an HTML comment node (`<!-- comment -->`) with content taken from the children, which must all be primitive (no nested nodes allowed, not even fragments). the content can optionally begin with `<!--` and end with `-->`, which will be stripped. [some substrings are not allowed inside the content](https://html.spec.whatwg.org/multipage/syntax.html#comments) to ensure unambiguous parsability; luxscript will error if it detects these forbidden substrings.
	* passing `$fragment` as the tag makes a fragment node, as *yet another* way to declare them. (way to go, fragment! you take the world record for having the largest number of distinct ways to declare you!)
	* passing `$doctype(string)` as the tag makes a doctype node (`<!doctype>`), where the parameter `string` determines what to print as the doctype – for instance, `$doctype("HTML")`. the parameter can also be `undefined` or omitted, in which case it defaults to `"html"`. (this is equivalent to `<Doctype is={string} />` from the JSX world.)
	* there's one more special key, `$context(contextInterface)`, for making [context nodes](./07-context.md). however, you can't actually use it yourself, as it requires a very peculiar argument type. it's only used internally by luxscript to make context layer components.
* one notable type *not* allowed for the tag is `undefined`. this is to prevent an error with JSX configuration in your project where the fragment factory comes out to `undefined`, usually due to a misspelled property on the `Lux` module.

with that, here's an even more grassroots way to write the basic layout component in JSX-less luxscript, with an additional HTML comment sprinkled in for fun:

```ts
// tsc/components/basic-layout-magic-keys.ts

import Lux, { $, $comment, $doctype } from "luxscript";

const BasicLayoutMagicKeys: Lux.Component = (_, lux) => {
	return $("", null,
		$($doctype(), null),
		$("html", null,
			$("head", null,
				$("meta", { "charset": "utf-8" }),
			),
			$("body", null,
				$($comment, { "_": "~" },
					" This is a lovely little HTML file.",
					" Don't you agree? -->",
				),
				lux.children,
			),
		),
	);
};

export const Example: Lux.Component = () => {
	return $(BasicLayoutMagicKeys, null, "Hello World!");
};

export default BasicLayoutMagicKeys;
```
```html
<!-- generated/basic-layout-magic-keys.html -->

<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8" />
	</head>
	<body>
		<!-- This is a lovely little HTML file. Don't you agree? -->
		Hello World!
	</body>
</html>
```


## when TypeScript fails you

occasionally, for some reason, TypeScript fails to infer the type parameters of `$`. in that case, you can provide them manually. they are the same as the type parameters of `Lux.Component`:

* the first is the type of the props object (except it must always be a subtype of `{}`, so this type is `{}` even if the real props argument to `$` is `null`);
* the second is the type of the children.

one case I came across that required this was a rewrite of `dollar-br.tsx` in no-JSX form:

```ts
// tsc/components/dollar-br-no-jsx.ts

import Lux, { $, Directives, forward } from "luxscript";

const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

const Br: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

export const Example: Lux.Component = () => {
	// doesn't typecheck without the explicit type parameters :(
	return $<{}, Lux.Renderable>("p", { "_": "=" },
		"there's no newline here,", $("br", null),
		"but here", $(Br, null),
		"there is!"
	);
};

export default Br;
```
```html
<!-- generated/dollar-br-no-jsx.html -->

<p>
	there's no newline here,<br/>but here<br/>
	there is!
</p>
```

hopefully, as TypeScript evolves, this section of the docs will no longer be necessary. but as long as TypeScript continues to be a source of headaches and confusion, may this be one extra tool in your toolbox.
