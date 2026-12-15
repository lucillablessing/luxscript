<h1>the <code>_</code> directive</h1>
<a href="04-directives.md">❮ previous: directives</a> · <a href="../readme.md">home</a> · <a href="06-the-colon-directives.md">next: the colon directives ❯</a>
<hr/>
<p>
	the directive <code>_</code>, the so-called <i>annotation</i>, probably has more functionality than any other single feature of luxscript. it's inspired by HTML shorthand languages that let you write things like <code>main#main-content.mobile</code> for <code>main id="main-content" class="mobile"</code>. it's best explained with an example:
</p>

```tsx
// ../examples/underscore-demo.tsx

import Lux from "@lux/luxscript";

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
```
```html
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
<p>
	in other words, <code>_</code> can modify the layout of the output HTML nodes and easily add IDs and classes.
</p>
<p>
	the processing of <code>_</code> is done in three steps:
</p>
<ul>
	<li>
		first, we try to coerce it into a string or an array of strings. deeper arrays are flattened, <code>undefined</code>, <code>null</code>, and <code>false</code> are ignored, and <code>true</code> is translated to the string <code>.&amp;</code> (more on that below). in particular, this means that you can apply multiple annotations by just passing a tuple. if we end up with an array, we merge the annotation effects of each element. space-separated strings are also split on whitespace.
	</li>
	<li>
		in each string, we first strip it of special sigils at the beginning or the end (or both). these sigils control layout details, overriding the default layout of an HTML element as determined by heuristics. the current list of these sigils is <code>~ = | ^ &lt; &gt; &lbrace; &rbrace; $</code>. you've already seen <code>|</code> in the example above; for the rest, see below.
	</li>
	<li>
		the remaining string is expected to be composed of segments beginning with either <code>#</code> or <code>.</code>, which apply IDs and classes respectively. the first segment may lack a prefix, in which case <code>.</code> is assumed. you can't pass multiple IDs; if you mistakenly do, luxscript will error. these segments may contain placeholders; these consist of either <code>&amp;</code> or <code>*</code> followed by any number of <code>+</code> characters. their meaning is explained below. segments may also be empty (just <code>#</code> or <code>.</code> with no name after it) as a shorthand for the placeholder <code>&amp;</code>.
	</li>
</ul>
<p>
	note also that <strong>the <code>_</code> directive only adds IDs and classes if there is no <code>id</code> or <code>class</code> attribute already specified</strong>. bare <code>id</code> and <code>class</code> attributes work normally, and take precedence. (yes, you can write <code>class</code> as an attribute in JSX! it used to <a href="https://stackoverflow.com/questions/46989454/class-vs-classname-in-react-16">not be possible in older versions</a>, but nowadays it works just fine. <code>class</code> can also be an object key in plain JavaScript!)
</p>
<p>
	by the way, if you want to attach the <code>_</code> directive to a <em>fragment</em> (a <code>&lt;&gt;</code>…<code>&lt;/&gt;</code> thingy), you can do so by explicitly rendering the <code>Fragment</code> component (that is, <code>&lt;Fragment _=&lbrace;…&rbrace;&gt;…&lt;/Fragment&gt;</code>), which is what <code>&lt;&gt;</code>…<code>&lt;/&gt;</code> really does under the hood. <code>Fragment</code> is also known as <code>_</code>, to be a bit less intrusive, in which case the invocation looks a little funny: <code>&lt;_ _=&lbrace;…&rbrace;&gt;…&lt;/_&gt;</code>. two underscores with wildly different meanings!
</p>

```tsx
// ../examples/underscore-fragment.tsx

import Lux, { _ } from "@lux/luxscript";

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
```
```html
<span>my children are</span>
<span>spread</span>
<span>across lines!</span>
<span>my children are</span><span>not</span><span>spread across lines!</span>
```
<p>
	(if you do end up invoking <code>Fragment</code> under the name <code>_</code>, then beware of components in which you access only the second argument, skipping the first argument by calling it <code>_</code>. in that case, this <code>_</code> will shadow the <code>Fragment</code> <code>_</code>, leaving you with very cryptic TypeScript error messages, or even more cryptic luxscript runtime errors if you're not using TypeScript.)
</p>
<h2>layout sigils</h2>
<p>
	the example below demonstrates the effects of all the layout sigils:
</p>

```tsx
// ../examples/underscore-layouts.tsx

import Lux, { Comment } from "@lux/luxscript";

const items: Lux.ComponentOut[] = [
	<li>nought</li>,
	<li>one</li>,
	<li>two</li>,
] as const;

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
```
```html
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
<p>
	the <code>&lt;</code> and <code>&gt;</code> sigils are a neater way to deal with JSX's rules for whitespace collapse, which I myself don't fully understand. it seems that JSX entirely removes whitespace at the beginning and end of a node, and, if the whitespace contains a newline(?), also between two nodes or between a node and text; other cases of whitespace seem to be collapsed to a single space character. the established practice in React when a space is wanted but JSX removes it is <a href="https://stackoverflow.com/questions/40264084/best-practice-when-adding-whitespace-in-jsx">to include an additional text node via <code>&lbrace;" "&rbrace;</code></a>, but this can be ugly. you can instead add a <code>&lt;</code> sigil to a node to emit an additional space before it, or <code>&gt;</code> to emit one after it, or both.
</p>
<p>
	the <code>&lbrace;</code> and <code>&rbrace;</code> sigils serve the same purpose as <code>&lt;</code> and <code>&gt;</code> respectively, but for adding spaces <em>inside</em> an element, and are intended mainly for adding spaces around HTML comment delimiters. (as in the example above, you can write HTML comments with the <a href="14-builtin-components.md">built-in <code>&lt;Comment/&gt;</code> component</a>.)
</p>
<p>
	the <code>$</code> sigil is mostly useful to add line breaks in HTML source code after a <code>&lt;br/&gt;</code> element. there's also a neat trick to add manual line breaks to your HTML, namely by rendering an empty fragment with a <code>$</code> sigil. <code>$</code> has a somewhat special behavior relative to other line breaks, such as the ones inserted by <code>|</code>: normally, line breaks are “collapsed”, meaning blank lines and lines that would consist entirely of whitespace are stripped from the output entirely (this behavior is what prevents empty fragments from rendering a blank line, for instance), but line breaks made with the <code>$</code> sigil are special in that they are never stripped. this means you can use the empty fragment trick with a <code>$</code> sigil to create blank lines if you so wish.
</p>

```tsx
// ../examples/dollar-fragment.tsx

import Lux, { _ } from "@lux/luxscript";

const DollarFragment: Lux.Component = () => {
	return (
		<p _="=">
			here's a manual line break<_ _="$" />
			in my lovely paragraph<_ _="$" />
			<_ _="$" />
			and here's a blank line, which normally can't occur!
		</p>
	);
};

export default DollarFragment;
```
```html
<p>
	here's a manual line break
	in my lovely paragraph

	and here's a blank line, which normally can't occur!
</p>
```
<p>
	note that if a single <code>_</code> directive combines multiple mutually contradictory sigils in one string, such as <code>_="|~"</code>, the result is unreliable: it could change unexpectedly between versions of luxscript. don't do it if you want consistent output. on the other hand, <em>multiple</em> <code>_</code> directives (e.g. a tuple, or the output of <code>Directives.withAnnotationPlus</code>) with contradictory sigils very much do have well-defined behavior: they favor the last one, which in the case of <code>Directives.withAnnotationPlus</code> is the annotation supplied in the second argument.
</p>
<p>
	also note that, while luxscript does split <em>literal</em> strings on newlines, this is rarely what you want, since it doesn't include the whole extent of JSX's whitespace processing. a lot of the time, such strings are an indication of poor component design. if you want to output several lines with the correct indentation, what you're more likely looking for is to <em>pass several strings in an array of child nodes</em> with the layout set to “block mode” using the <code>|</code> sigil if necessary.
</p>

```tsx
// ../examples/multiline.tsx

import Lux from "@lux/luxscript";

const Multiline: Lux.Component = () => {
	const badParagraphContents = `
		strings like this one
		will inherently render badly.
		do not do this.
		(even the ending tag got screwed)
	`;
	const goodParagraphContents: string[] = [
		"do this instead",
		"(or just write inline JSX if you can)",
	] as const;
	return (
		<>
			<p>{badParagraphContents}</p>
			<p _="|">{goodParagraphContents}</p>
		</>
	);
};

export default Multiline;
```
```html
<p>		strings like this one		will inherently render badly.		do not do this.		(even the ending tag got screwed) </p>
<p>
	do this instead
	(or just write inline JSX if you can)
</p>
```
<p>
	luxscript also splits <em>attribute values</em> on newlines, and in this case, they <em>are</em> the usual way of pretty-printing them across multiple lines, e.g. for multiline <a href="https://hyperscript.org">hyperscript</a> code or the <code>d</code> attribute in inline SVG. this is because attribute values don't support non-primitives, nor are there layout sigils per-attribute.
</p>

```tsx
// ../examples/svg-path.tsx

import Lux from "@lux/luxscript";

const Path: Lux.Component = () => {
	return (
		<svg
			_="^"
			xmlns="http://www.w3.org/2000/svg"
			width={1}
			height={1}
			viewBox="-0.5 -0.5 2 2"
		>
			<path
				_="^"
				fill="transparent"
				stroke="black"
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="0.125"
				d="
					M 0    0.5
					L 0.5  0
					L 1    0.5
					L 0.5  1
					L 0.25 0.75
					L 0.5  0.5
				"
			/>
		</svg>
	);
};

export default Path;
```
```html
<svg
	width="1"
	height="1"
	viewBox="-0.5 -0.5 2 2"
	xmlns="http://www.w3.org/2000/svg"
>
	<path
		d="
			M 0    0.5
			L 0.5  0
			L 1    0.5
			L 0.5  1
			L 0.25 0.75
			L 0.5  0.5
		"
		fill="transparent"
		stroke="black"
		stroke-linecap="round"
		stroke-linejoin="round"
		stroke-width="0.125"
	/>
</svg>
```
<h2>placeholders for IDs and classes</h2>
<p>
	placeholders for IDs and classes (<code>&amp;</code>, <code>*</code>, <code>&amp;+</code>, <code>*+</code>, etc.) are replaced with the tag name of either the current element (if no pluses are given) or one of its ancestors (walking “up” the node tree as many times as there are pluses). the difference between <code>&amp;</code> and <code>*</code> is that <code>&amp;</code> ignores native HTML elements when going up the tree, while <code>*</code> does not. in either case, the name found is converted to kebab case. this is useful for generating class names for methodologies such as <a href="https://bem.info/en/methodology/naming-convention/">BEM</a>, especially when combined with the shorthand of using an empty segment to mean <code>&amp;</code>, or even setting the whole <code>_</code> directive as a boolean attribute to mean <code>.&amp;</code>.
</p>
<p>
	the tag names of HTML elements are their literal tag names. the tag name of a custom component is defined as the <code>name</code> property of their defining function, which is assigned either from a named function expression or declaration (e.g. <code>export default function Text()</code>) or by assigning a function expression to a variable (e.g. <code>const Text = () =&gt;</code>). any other kind of JSX node, including ones made from anonymous functions, have an empty string as their tag name. such nodes will be skipped in the parent chain.
</p>

```tsx
// ../examples/placeholder-demo.tsx

import Lux from "@lux/luxscript";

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
```
```html
<p class="text">some text</p>
<p class="text">this is the same, since the element's name is Text</p>
<p class="p">this, however, isn't, because we're not skipping p</p>
<div class="box">this is a Box</div>
<p class="placeholder-demo__text">
	ancestors allow for BEM-style combinators. note that the fragment node is skipped here since it has no name. also note the layout sigil
</p>
<p id="text" class="classy text">empty segments are also &amp;!</p>
```
<hr/>
<a href="04-directives.md">❮ previous: directives</a> · <a href="../readme.md">home</a> · <a href="06-the-colon-directives.md">next: the colon directives ❯</a>
