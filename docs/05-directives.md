# directives

luxscript provides a system of *directives*, which are pseudo-attributes or pseudo-props you can always attach to any JSX node, but which won't be printed as attributes or accessible as props. instead, on HTML elements, they're consumed by luxscript itself to write other attributes on the element or to influence its visual output, whereas on custom components, they're accessible under the property `directives` of the `lux` object to allow passing it down to child nodes. they're much like an opposite of `$$`, which is automatically *added* by luxscript to your props object even though you don't specify it yourself.

the most powerful directive, and possibly the ones you'll be using most often, is also the one with the shortest name: `_`, the so-called “annotation”. all other directives in luxscript apart from `_` have names containing a colon (`:`). luxscript reserves all such names for future use as directives. the current set of directives recognized by luxscript is `_`, `class:list`, and `style:set`.

if you need to include an attribute on an HTML element that has the same name as a luxscript directive (e.g. to put [hyperscript code](https://hyperscript.org/) on an element with the `_` attribute), just prefix the attribute name with `_`. so to include a literal `_` attribute, write two underscores: `__`. (this ‘underscore escape’ is transparent: you can escape any HTML attribute with it, not just luxscript directives. if you need an attribute starting with one underscore, start it with two; for one with two, write it with three; etc.)

the `Directives` module exposes some functions, all of whose names have the form `with*` or `with*Plus`. they allow you to transform the directives before passing them down, by either replacing the directive's value entirely, or by “appending” onto it (that is, giving it a value equivalent to the combined effects of the previous and the input, favoring the input in case of a conflict), respectively.

for instance, here's a component that renders a `<p/>` element with custom directives, but always “adding the effect of `{ "display": "none" }`” to the `style:set` directive. (for the purposes of this example, all you need to know about `style:set` is that it renders a plain JavaScript object of CSS styles as a string in the `style` attribute.)

```tsx
// tsc/components/paragraph-with-display-none.tsx

import Lux, { Directives } from "luxscript";

const ParagraphWithDisplayNone: Lux.Component = (_, lux) => {
	const directives = Directives.withStylesPlus(
		lux.directives,
		{ "display": "none" },
	);
	return <p {...directives}>{lux.children}</p>;
};

export const Example: Lux.Component = () => {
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

export default ParagraphWithDisplayNone;
```
```html
<!-- generated/paragraph-with-display-none.html -->

<p style="display: none">I'm hidden from visual browsers!</p>
<p style="color: red; display: none">I am too, but notice my other styles still remain!</p>
```

the full list of these functions is:

* `withAnnotation(Plus)?`: replaces or “appends” to the value of the `_` directive.
* `withClasses(Plus)?`: replaces or “appends” to the value of the `class:list` directive.
* `withStyles(Plus)?`: replaces or “appends” to the value of the `style:set` directive.
