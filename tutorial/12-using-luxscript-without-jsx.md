<h1>using luxscript without JSX</h1>
<a href="11-renderer-settings.md">❮ previous: renderer settings</a> · <a href="../readme.md">home</a> · <a href="13-using-luxscript-without-typescript.md">next: using luxscript without TypeScript ❯</a>
<hr/>
<p>
	up to this point, almost all luxscript examples in this documentation were written in JSX. but JSX is just a syntax extension that transpiles to plain JavaScript, so it's possible to use luxscript without JSX. this is useful if you want to avoid needing a transpilation step – for instance, <a href="https://nodejs.org/api/typescript.html#type-stripping">Node.js supports executing <code>.ts</code> files</a>, but not <code>.tsx</code> files.
</p>
<p>
	to use luxscript without JSX, you ought to know what JSX transpiles to. a JSX expression such as the following:
</p>

```tsx
import Lux from "@lux/luxscript";
export default () => <a href="/">Back to home</a>;
```
<p>
	transpiles exactly to this:
</p>

```js
import Lux from "@lux/luxscript";
export default () => Lux.createElement("a", { href: "/" }, "Back to home");
```
<p>
	(that's why TypeScript requires you import <code>Lux</code> when using JSX even if there are no references to the name <code>Lux</code> in the file.)
</p>
<p>
	more specifically, a JSX node transpiles to a call of a so-called <i>element factory</i> (here called <code>Lux.createElement</code>), with the following arguments:
</p>
<ol start="0">
	<li>
		the first argument to the element factory is the <i>tag</i>, which is a string in the case of lowercase element names (as in the example above: <code>&lt;a/&gt;</code> becomes <code>"a"</code>) or the variable itself in all other cases (so <code>&lt;Component/&gt;</code>) would become <code>Component</code>, not the string <code>"Component"</code>).
		<ul>
			<li>
				the tag can actually also be a sequence of identifiers separated by periods. those cases will also transpile to variable references rather than strings, even if they're lowercase: <code>&lt;tag.name/&gt;</code> transpiles to a factory call with <code>tag.name</code> as the tag.
			</li>
			<li>
				JSX fragments (<code>&lt;&gt;</code>…<code>&lt;/&gt;</code>) are just JSX nodes with an implicit <code>Lux.Fragment</code> tag (equivalent to <code>&lt;Lux.Fragment&gt;</code>…<code>&lt;/Lux.Fragment&gt;</code>).
			</li>
			<li>
				if you recall, <code>Lux.Fragment</code> is also known as <code>_</code>, so you can also write <code>&lt;_&gt;</code>…<code>&lt;/_&gt;</code>.
			</li>
		</ul>
	</li>
	<li>
		the second argument is usually the object of all passed attributes or props (as written in the JSX, so including potential directives, and not including <code>$$</code>).
		<ul>
			<li>
				however, if no props were given, <code>null</code> will be passed instead of an empty object literal. this is probably an optimization to avoid pointlessly allocating too many empty objects.
			</li>
			<li>
				JSX transpilation will always generate this <code>null</code>, even for nullary (heh) function components. conversely, TypeScript will complain if you don't include it in “handwritten” non-JSX luxscript code.
			</li>
		</ul>
	</li>
	<li>
		any arguments after those two are variadic: those are the children of the node. they can be other nodes, or strings, or anything else that <a href="03-passing-children.md">can be passed as children to JSX</a>.
	</li>
</ol>
<p>
	this is all you need to know to use luxscript without JSX!
</p>
<p>
	as you've seen in the <a href="08-picoparser.md">Picoparser section on forwarded components</a>, the element factory is also available under the named import <code>$</code>. this name is recommended over <code>Lux.createElement</code> for “handwritten” non-JSX luxscript code.
</p>
<h2>special tags</h2>
<p>
	when you're working with non-JSX, the tag type (the type of things you can pass as the first argument to <code>$</code>/<code>Lux.createElement</code>) is actually even wider than just non-empty strings or function components. (but <i>pssst</i>, don't tell TypeScript; non-empty strings and function components are still the only things <em>JSX</em> allows you to pass there!)
</p>
<ul>
	<li>
		you can pass an <em>empty</em> string as the tag to make a fragment, instead of <code>Lux.Fragment</code> or <code>_</code>. this makes for a nice parallelism to the <code>&lt;&gt;</code>…<code>&lt;/&gt;</code> syntax sugar.
	</li>
	<li>
		one notable type <em>not</em> allowed for the tag is <code>undefined</code>. this is intentional: it's to prevent an error with JSX configuration in your project where the fragment factory comes out to <code>undefined</code>, usually due to a misspelled property on the <code>Lux</code> module.
	</li>
</ul>
<p>
	here's a basic example, a JSX-less way to write the <code>&lt;BasicLayout/&gt;</code> components in JSX-less luxscript:
</p>

```ts
// ../examples/jsxless/basic-layout.ts

import Lux, { $, Doctype } from "@lux/luxscript";

export const BasicLayoutJsxless: Lux.Component = (_, lux) => {
	return $("", null,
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

const Example: Lux.Component = () => {
	return $(BasicLayoutJsxless, null, "Hello World!");
};

export default Example;
```
```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8" />
	</head>
	<body>Hello World!</body>
</html>
```
<h2>when TypeScript fails you</h2>
<p>
	occasionally, for some reason, TypeScript fails to infer the type parameters of <code>$</code>. in that case, you can provide them manually, they are the same as the type parameters of <code>Lux.Component</code>:
</p>
<ol start="0">
	<li>
		the first is the type of the props object (except it must always be a subtype of <code>&lbrace;&rbrace;</code>, so this type is <code>&lbrace;&rbrace;</code> even if the real props argument to <code>$</code> is <code>null</code>; trust me, it works out);
	</li>
	<li>
		the second is the type of the children.
	</li>
</ol>
<p>
	one case I came across that required this was a rewrite of <code>dollar-br.tsx</code> in no-JSX form:
</p>

```ts
// ../examples/jsxless/dollar-br.ts

import Lux, { $, Directives, forward } from "@lux/luxscript";

const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

const BrJsxless: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

const Example: Lux.Component = () => {
	// doesn't typecheck without the explicit type parameters :(
	type P = {};
	type C = Lux.Renderable;
	return $<P, C>("p", { "_": "=" },
		"there's no newline here,", $("br", null),
		"but here", $(BrJsxless, null),
		"there is!"
	);
};

export default Example;
```
```html
<p>
	there's no newline here,<br/>but here<br/>
	there is!
</p>
```
<p>
	hopefully, as TypeScript evolves, this section of the docs will no longer be necessary. but as long as TypeScript continues to be a source of headaches and confusion, may this be one extra tool in your toolbox.
</p>
<hr/>
<a href="11-renderer-settings.md">❮ previous: renderer settings</a> · <a href="../readme.md">home</a> · <a href="13-using-luxscript-without-typescript.md">next: using luxscript without TypeScript ❯</a>
