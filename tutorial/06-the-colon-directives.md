<h1>the colon directives</h1>
<a href="05-the-underscore-directive.md">❮ previous: the &lt;code&gt;_&lt;/code&gt; directive</a> · <a href="../readme.md">home</a> · <a href="07-context.md">next: context ❯</a>
<hr/>
<h2><code>class:list</code></h2>
<p>
	the <code>class:list</code> directive allows you to specify a group of classes in a similar way to how <a href="https://www.npmjs.com/package/clsx">clsx</a>/<a href="https://www.npmjs.com/package/classnames">classnames</a>-style libraries let you do it: <code>undefined</code>, <code>null</code>, and booleans are ignored, strings are whitespace-cleansed and deduplicated and sorted, iterables are iterated through (and flattened, and deduplicated, and sorted), and plain JavaScript objects have their own string keys added if and only if the corresponding value is truthy. the result is written to the <code>class</code> attribute, if one is not already present. (this directive is quite performant since all the work of converting it to a pretty class string is only done once, namely when an HTML element is actually being rendered.)
</p>

```tsx
// ../examples/fancy-quote.tsx

import Lux from "luxscript";

export const FancyQuote: Lux.Component<{
	bold?:   boolean;
	italic?: boolean;
}> = ({ bold, italic }, lux) => {
	return (
		<blockquote class:list={[
			italic && "italic",
			bold   && "bold",
		]}>
			{lux.children}
		</blockquote>
	);
};

export const FancyQuoteWithObject: Lux.Component<{
	bold?:   boolean;
	italic?: boolean;
}> = ({ bold, italic }, lux) => {
	return (
		<blockquote class:list={{
			"bold":       bold,
			"italic":     italic,
			"very-fancy": bold && italic,
		}}>
			{lux.children}
		</blockquote>
	);
};

const Example: Lux.Component = () => {
	return (
		<>
			<FancyQuote>
				Don't drink and derive.
			</FancyQuote>
			<FancyQuote bold italic>
				6 was afraid of 7 because 7 8 9.
			</FancyQuote>
			<FancyQuoteWithObject>
				Are monsters good at math?
				Not unless you Count Dracula.
			</FancyQuoteWithObject>
			<FancyQuoteWithObject bold italic>
				I had an argument with a 90-degree angle.
				It turned out it was right.
			</FancyQuoteWithObject>
		</>
	);
};

export default Example;
```
```html
<blockquote>Don't drink and derive.</blockquote>
<blockquote class="bold italic">6 was afraid of 7 because 7 8 9.</blockquote>
<blockquote>Are monsters good at math? Not unless you Count Dracula.</blockquote>
<blockquote class="bold italic very-fancy">I had an argument with a 90-degree angle. It turned out it was right.</blockquote>
```
<p>
	(there's nothing magical about the double curly braces in <code>&lt;FancyQuoteWithObject/&gt;</code>; that's <a href="https://stackoverflow.com/questions/22671582/what-is-the-purpose-of-double-curly-braces-in-reacts-jsx-syntax">just a JavaScript object literal inside the JSX curly braces</a>.)
</p>
<h2><code>style:set</code></h2>
<p>
	you've already seen the <code>style:set</code> directive in the example for the <code>Directives</code> transformation functions, so you have a basic idea of what it does. the <code>style:set</code> directive allows you to set styles as a JavaScript plain object, similar to React. the object's own properties are converted to a CSS declaration string and written to the <code>style</code> attribute if not already present. <code>style:set</code> can also be <code>undefined</code>, <code>null</code>, or a boolean, which are ignored.
</p>
<p>
	unlike in React, the property keys are not automatically converted from camelCase to kebab-case, to avoid complications regarding what to do with vendor prefixes and CSS variables. they <em>do</em>, however, convert <em>underscores</em> to hyphens, to allow you to unquote the keys if you so wish. the property values must be primitives; string-likes are converted to strings, non-string-likes are ignored.
</p>
<p>
	be aware that <strong>the resulting string is not checked for validity as a CSS declaration</strong>, as doing so would be far beyond the scope of luxscript. worst case, the styles just won't work, but at least the HTML will still be valid. in any case, the style string <em>is</em> properly HTML-escaped.
</p>

```tsx
// ../examples/visua11y-hidden.tsx

import Lux from "luxscript";

export const Visua11yHidden: Lux.Component = (_, lux) => {
	// https://css-tricks.com/inclusively-hidden
	return (
		<span style:set={{
			clip_path:   "inset(50%)",
			overflow:    "hidden",
			position:    "absolute",
			white_space: "nowrap",
			width:       "1px",
			height:      "1px",
		}}>
			{lux.children}
		</span>
	);
};

const Example: Lux.Component = () => {
	return (
		<Visua11yHidden>
			Only non-visual browsers can see this
		</Visua11yHidden>
	);
};

export default Example;
```
```html
<span style="clip-path: inset(50%); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px">Only non-visual browsers can see this</span>
```
<hr/>
<a href="05-the-underscore-directive.md">❮ previous: the &lt;code&gt;_&lt;/code&gt; directive</a> · <a href="../readme.md">home</a> · <a href="07-context.md">next: context ❯</a>
