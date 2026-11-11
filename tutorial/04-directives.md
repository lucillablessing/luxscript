<h1>directives</h1>
<a href="03-passing-children.md">❮ previous: passing children</a> · <a href="../readme.md">home</a> · <a href="05-the-underscore-directive.md">next: the &lt;code&gt;_&lt;/code&gt; directive ❯</a>
<hr/>
<p>
	luxscript provides a system of <i>directives</i>, which are pseudo-attributes or pseudo-props you can always attach to any JSX node, but which won't be printed as attributes or accessible as props. instead, on HTML elements, they're consumed by luxscript itself to write other attributes on the element or to influence its visual output, whereas on custom components, they're accessible under the property <code>directives</code> of the <code>lux</code> object to allow passing them down to child nodes. they're much like an opposite of <code>$$</code>, which is automatically <em>added</em> by luxscript to your props object even though you don't specify it yourself.
</p>
<p>
	the most powerful directive, and possibly the one you'll be using most often, is also the one with the shortest name: <code>_</code>, the so-called ‘annotation’. all other directives in luxscript apart from <code>_</code> have names containing a colon (<code>:</code>). luxscript reserves all such names for future use as directives. the current set of directives recognized by luxscript is <code>_</code>, <code>class:list</code>, and <code>style:set</code>.
</p>
<p>
	if you need to include an attribute on an HTML element that has the same name as a luxscript directive (e.g. to put <a href="https://hyperscript.org">hyperscript code</a> on an element with the <code>_</code> attribute), just prefix the attribute name with <code>_</code>. so to include a literal <code>_</code> attribute, write two underscores: <code>__</code>. (this ‘underscore escape’ only takes place on attribute names that are already shaped like directives, meaning either containing a colon or consisting exclusively of one or more underscores. if such an attribute name is found and it starts with an underscore, that underscore will be stripped. so if you need an attribute name starting with one underscore, write it with two; for one with two, write it with three; etc.)
</p>
<p>
	the <code>Directives</code> module exposes some functions, all of whose names have the form <code>with*</code> or <code>with*Plus</code>. they allow you to transform the directives before passing them down, respectively by either replacing the directive's value entirely or by “appending” onto it (that is, giving it a value equivalent to the combined effects of the previous and the input, favoring the input in case of a conflict).
</p>
<p>
	as an example, here's a component that renders a <code>&lt;p/&gt;</code> element with custom directives, but always “adding the effect of <code>&lbrace; "display": "none" &rbrace;</code> to the <code>style:set</code> directive. (for the purposes of this example, all you need to know about <code>style:set</code> is that it renders a plain JavaScript object of CSS styles into a string in the <code>style</code> attribute.)
</p>

```tsx
// ../examples/paragraph-with-display-none.tsx

import Lux, { Directives } from "luxscript";

export const ParagraphWithDisplayNone: Lux.Component = (_, lux) => {
	const directives = Directives.withStylesPlus(
		lux.directives,
		{ "display": "none" },
	);
	return <p {...directives}>{lux.children}</p>;
};

const Example: Lux.Component = () => {
	const red = { "color": "red" };
	return (
		<>
			<ParagraphWithDisplayNone>
				I'm hidden from visual browsers!
			</ParagraphWithDisplayNone>
			<ParagraphWithDisplayNone style:set={red}>
				I am too, but notice my other styles still remain!
			</ParagraphWithDisplayNone>
		</>
	);
};

export default Example;
```
```html
<p style="display: none">I'm hidden from visual browsers!</p>
<p style="color: red; display: none">I am too, but notice my other styles still remain!</p>
```
<p>
	the full list of these functions is:
</p>
<ul>
	<li><code>withAnnotation(Plus)?</code>: replaces or “appends” to the value of the <code>_</code> directive.</li>
	<li><code>withClasses(Plus)?</code>: replaces or “appends” to the value of the <code>class:list</code> directive.</li>
	<li><code>withStyles(Plus)?</code>: replaces or “appends” to the value of the <code>style:set</code> directive.</li>
</ul>
<hr/>
<a href="03-passing-children.md">❮ previous: passing children</a> · <a href="../readme.md">home</a> · <a href="05-the-underscore-directive.md">next: the &lt;code&gt;_&lt;/code&gt; directive ❯</a>
