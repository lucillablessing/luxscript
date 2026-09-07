# the underscore directive

the directive `_`, the so-called “annotation”, probably has more functionality than any other single feature of luxscript. it's inspired by HTML shorthand languages that let you write things like `<main#main-content.mobile>` for `<main id="main-content" class="mobile">`. it's best explained with an example:

```tsx
// tsc/components/underscore-demo.tsx

import Lux from "luxscript";

const Text: Lux.Component = (_, lux) => {
	return <p {...lux.directives}>{lux.children}</p>;
};

const UnderscoreDemo: Lux.Component = () => {
	return (
		<>
			<Text _=".look-a-class">classy!</Text>
			<Text _="#my-id.classy.another-class">very classy!</Text>
			<Text _="#my-id .classy .another-class">spaces work too</Text>
			<Text _="just-a-class">first class can omit the dot</Text>
			<Text _="#my-id just-a-class">can omit it after spaces too</Text>
			<Text _="|">“block element”-like output!</Text>
			<Text _=".classy|">this also works</Text>
			<Text _="|.classy">so does this!</Text>
			<Text _>
				default class is element itself in kebab case
			</Text>
			<Text _="&">
				this is equivalent; &amp; is a placeholder
			</Text>
			<Text _="&+">
				this is my parent
			</Text>
		</>
	);
};

export default UnderscoreDemo;
export { UnderscoreDemo as Example };
```
```html
<!-- generated/underscore-demo.html -->

<p class="look-a-class">classy!</p>
<p id="my-id" class="another-class classy">very classy!</p>
<p id="my-id" class="another-class classy">spaces work too</p>
<p class="just-a-class">first class can omit the dot</p>
<p id="my-id" class="just-a-class">can omit it after spaces too</p>
<p>
	“block element”-like output!
</p>
<p class="classy">
	this also works
</p>
<p class="classy">
	so does this!
</p>
<p class="text">default class is element itself in kebab case</p>
<p class="text">this is equivalent; &amp; is a placeholder</p>
<p class="underscore-demo">this is my parent</p>
```

in other words, `_` can modify the layout of the output HTML nodes and easily add IDs and classes.

the processing of `_` is done in three steps:
* first, we try to coerce it into a string or an array of strings. deeper arrays are flattened, `undefined`, `null`, and `false` are ignored, and `true` is translated to the string `.&` (more on that below). in particular, this means that you can apply multiple annotations by just passing a tuple. if we end up with an array, we merge the annotation effects of each element. space-separated strings are also split on whitespace.
* in each string, we first strip it of special sigils at the beginning or the end (or both). these sigils control layout details, overriding the default layout of an HTML element determined by heuristics. the current list of these sigils is `~ = | ^ < > $`. you've already seen `|` in the example above; for the rest, [see below](#layout-sigils).
* the remaining string is expected to be composed of segments beginning with either `#` or `.`, which apply IDs and classes respectively. the first segment may lack a prefix, in which case `.` is assumed. you can't pass multiple IDs; if you mistakenly do, luxscript will error. these segments may contain placeholders; these consist of either `&` or `*` followed by any number of `+` characters. [their meaning is explained below](#placeholders-for-ids-and-classes).

note also that **the `_` directive only adds IDs and classes if there is no `id` or `class` attribute already specified**. bare `id` and `class` attributes take precedence. (yes, you can write `class` as an attribute! it used to [not be possible in older versions of JSX](https://stackoverflow.com/questions/46989454/class-vs-classname-in-react-16), but nowadays it works just fine. `class` can also be an object key in plain JavaScript!)

by the way, if you want to attach the `_` directive to a *fragment* (a `<>`…`</>` thingy), you can do so by explicitly rendering the `Fragment` component, which is what `<>`…`</>` does under the hood. it's also known as `_`, to be a bit less intrusive.

```tsx
// tsc/components/underscore-fragment.tsx

import Lux, { _ } from "luxscript";

const UnderscoreFragment: Lux.Component = () => {
	return (
		<>
			<>
				<span>my children are</span>
				<span>spread</span>
				<span>across lines!</span>
			</>
			<_ _="~">
				<span>my children are</span>
				<span>not</span>
				<span>spread across lines!</span>
			</_>
		</>
	);
};

export default UnderscoreFragment;
export { UnderscoreFragment as Example };
```
```html
<!-- generated/underscore-fragment.html -->

<span>my children are</span>
<span>spread</span>
<span>across lines!</span>
<span>my children are</span><span>not</span><span>spread across lines!</span>
```


## layout sigils

the example below demonstrates the effects of all the layout sigils:

```tsx
// tsc/components/underscore-layouts.tsx

import Lux, { Comment } from "luxscript";

const items = [
	<li>nought</li>,
	<li>one</li>,
	<li>two</li>,
];

const UnderscoreLayouts: Lux.Component = () => {
	return (
		<>
			my default layout:
			<ol>{items}</ol>
			“inline” layout:
			<ol _="~">{items}</ol>
			“inline-block” layout:
			<ol _="=">{items}</ol>
			“block” layout (my default):
			<ol _="|">{items}</ol>
			attributes are all on one line by default,
			but ^ toggles that:
			<ol type="a" start={3} reversed>{items}</ol>
			<ol type="a" start={3} reversed _="^">{items}</ol>
			&lt; and &gt; are for dealing with JSX's whitespace collapse
			and reducing the need for manual " " nodes:
			<p _="=">
				<b>no space</b>
				between these two
			</p>
			<p _="=">
				<b _=">">order has</b>
				been restored!
			</p>
			&lbrace; and &rbrace; are like &lt; and &gt;
			but adding spaces inside an element instead:
			<Comment>
				no spaces here
			</Comment>
			<Comment _="{}">
				but this is spaced properly!
			</Comment>
			$ forces a newline after an element:
			<p _="=">
				there's no newline here,<br/>
				but here<br _="$" />
				there is!
			</p>
		</>
	);
};

export default UnderscoreLayouts;
export { UnderscoreLayouts as Example };
```
```html
<!-- generated/underscore-layouts.html -->

my default layout:
<ol>
	<li>nought</li>
	<li>one</li>
	<li>two</li>
</ol>
“inline” layout:
<ol><li>nought</li><li>one</li><li>two</li></ol>
“inline-block” layout:
<ol>
	<li>nought</li><li>one</li><li>two</li>
</ol>
“block” layout (my default):
<ol>
	<li>nought</li>
	<li>one</li>
	<li>two</li>
</ol>
attributes are all on one line by default, but ^ toggles that:
<ol reversed start="3" type="a">
	<li>nought</li>
	<li>one</li>
	<li>two</li>
</ol>
<ol
	reversed
	start="3"
	type="a"
>
	<li>nought</li>
	<li>one</li>
	<li>two</li>
</ol>
&lt; and &gt; are for dealing with JSX's whitespace collapse and reducing the need for manual " " nodes:
<p>
	<b>no space</b>between these two
</p>
<p>
	<b>order has</b> been restored!
</p>
&lbrace; and &rbrace; are like &lt; and &gt; but adding spaces inside an element instead:
<!--no spaces here-->
<!-- but this is spaced properly! -->
$ forces a newline after an element:
<p>
	there's no newline here,<br/>but here<br/>
	there is!
</p>
```

the `<` and `>` sigils are a neater way to deal with JSX's rules for whitespace collapse – JSX entirely removes whitespace at the beginning and end of a node, and between two nodes or between a node and text if the whitespace contains a newline(?); other cases of whitespace are collapsed to a single space character. the established practice in React when a space is wanted but JSX removes it is [to include an additional text node via `{" "}`](https://stackoverflow.com/questions/40264084/best-practice-when-adding-whitespace-in-jsx), but this can be ugly. you can instead add a `<` sigil to a node to emit an additional space before it, or `>` to emit one after it, or both. the `{` and `}` sigils serve the same purpose, but for adding spaces *inside* an element, and are intended mainly for adding spaces around HTML comment delimiters. (you can write HTML comments with the [built-in `<Comment/>` component](./14-builtin-components.md).)

the `$` sigil is mostly useful to add line breaks in HTML source code after a `<br/>` element. there's also a neat trick to add manual line breaks to your HTML, namely by rendering an empty fragment with a `$` sigil:

```tsx
// tsc/components/dollar-fragment.tsx

import Lux, { _ } from "luxscript";

const DollarFragment: Lux.Component = () => {
	return (
		<p _="=">
			here's a manual line break<_ _="$" />
			in my lovely paragraph
		</p>
	);
};

export default DollarFragment;
export { DollarFragment as Example };
```
```html
<!-- generated/dollar-fragment.html -->

<p>
	here's a manual line break
	in my lovely paragraph
</p>
```

note that if a single `_` directive combines multiple mutually contradictory sigils in one string, such as `_="|~"`, the result is unreliable (it could change unexpectedly between versions of luxscript). don't do it if you want consistent output. on the other hand, *multiple* `_` directives (e.g. as the output of `Directives.withAnnotationPlus`) with contradictory sigils very much do have well-defined behavior: they favor the last one, which in the case of `withAnnotationPlus` is the annotation supplied in the second argument.

also note that if you pass a string containing literal newlines, **they will be output as-is**. this is for performance reasons – strings are HTML escaped, nothing more – and also because a lot of the time it's an indication of poor component design. if you want to output several lines with the correct indentation, *pass several strings as child nodes*. set the layout to “block mode” with the `|` sigil if necessary.

```tsx
// tsc/components/multiline.tsx

import Lux from "luxscript";

const Multiline: Lux.Component = () => {
	const badParagraphContents = `
		strings like this one
		will inherently render badly.
		do not do this.
		(even the ending tag got screwed)
	`;
	const goodParagraphContents = [
		"do this instead",
		"(or just write inline JSX if you can)",
	];
	return (
		<>
			<p>{badParagraphContents}</p>
			<p _="|">{goodParagraphContents}</p>
		</>
	);
};

export default Multiline;
export { Multiline as Example };
```
```html
<!-- generated/multiline.html -->

<p>		strings like this one		will inherently render badly.		do not do this.		(even the ending tag got screwed)	</p>
<p>
	do this instead
	(or just write inline JSX if you can)
</p>
```


## placeholders for IDs and classes

the meaning of the placeholders for assigning IDs and classes (`&`, `*`, `&+`, `*+`, etc.) is to be replaced with the tag name of either the current element (if no pluses are given) or one of its ancestors (walking “up” the node tree as many times as there are pluses). the difference between `&` and `*` is that `&` ignores native HTML elements when going up the tree, while `*` does not. in either case, the name found is converted to kebab case. this is useful for methodologies such as [BEM](https://getbem.com/introduction/), especially when combined with the shorthand of using an empty segment (just `#` or `.` with no name after it) to mean `&`, or even setting the whole `_` directive as a boolean attribute to mean `.&`.

the tag names of HTML elements are their literal tag names. the tag name of a custom component is the `name` property of their corresponding function, which is assigned either from a named function expression or declaration (`export default function Text(...) ...`) or by assigning a function expression to a variable (`const Text = () => ...`). any other kind of JSX node, including ones made from anonymous functions, have an empty string as their tag name, and such nodes will be skipped in the parent chain.

```tsx
// tsc/components/placeholder-demo.tsx

import Lux from "luxscript";

const Text: Lux.Component = (_, lux) => {
	return <p {...lux.directives}>{lux.children}</p>;
};

const Box: Lux.Component = (_, lux) => {
	return <div _>{lux.children}</div>;
};

const PlaceholderDemo: Lux.Component = () => {
	return (
		<>
			<p _="text">some text</p>
			<Text _>this is the same, since the element's name is Text</Text>
			<Text _="*">this, however, isn't, because we're not skipping p</Text>
			<Box>this is a Box</Box>
			<Text _="|&+__&">
				ancestors allow for BEM-style combinators.
				note that the fragment node is skipped here since it has no name.
				also note the layout sigil
			</Text>
			<Text _="#..classy">empty segments are also &amp;!</Text>
		</>
	);
};

export default PlaceholderDemo;
export { PlaceholderDemo as Example };
```
```html
<!-- generated/placeholder-demo.html -->

<p class="text">some text</p>
<p class="text">this is the same, since the element's name is Text</p>
<p class="p">this, however, isn't, because we're not skipping p</p>
<div class="box">this is a Box</div>
<p class="placeholder-demo__text">
	ancestors allow for BEM-style combinators. note that the fragment node is skipped here since it has no name. also note the layout sigil
</p>
<p id="text" class="classy text">empty segments are also &amp;!</p>
```
