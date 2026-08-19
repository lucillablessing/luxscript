# the colon directives


## `class:list`

the `class:list` directive allows you to specify a group of classes in a similar way to how [clsx](https://www.npmjs.com/package/clsx)/[classnames](https://www.npmjs.com/package/classnames)-style libraries let you do it. `undefined`, `null`, and booleans are ignored, strings are whitespace-cleansed and deduplicated and sorted, iterables are iterated through (and flattened, and deduplicated, and sorted), and plain JavaScript objects have their own string keys added if and only if the corresponding value is truthy. the result is written to the `class` attribute, if one is not already present. (this directive is quite performant since all the work of converting it to a pretty class string is done as late as possible, namely when an HTML element is actually being rendered.)

```tsx
// tsc/components/fancy-quote.tsx

import Lux from "luxscript";

const FancyQuote: Lux.Component<{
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

const FancyQuoteWithObject: Lux.Component<{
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

export const Example: Lux.Component = () => {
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

export default FancyQuote;
```
```html
<!-- generated/fancy-quote.html -->

<blockquote>Don't drink and derive.</blockquote>
<blockquote class="bold italic">6 was afraid of 7 because 7 8 9.</blockquote>
<blockquote>Are monsters good at math? Not unless you Count Dracula.</blockquote>
<blockquote class="bold italic very-fancy">I had an argument with a 90-degree angle. It turned out it was right.</blockquote>
```

(there's nothing magical about the double curly braces in `<FancyQuoteWithObject/>`; that's [just a JavaScript object literal inside the JSX curly braces](https://stackoverflow.com/questions/22671582/what-is-the-purpose-of-double-curly-braces-in-reacts-jsx-syntax).)


## `style:set`

you've already seen the `style:set` directive in the example for `Directives` transformation functions, so you have a basic idea of what it does. the `style:set` directive allows you to set styles as a JavaScript plain object, similar to React. the object's own properties are converted into a CSS declaration string and written to the `style` attribute if not already present. `style:set` can also be a string, which simply gets trimmed with no further processing, or `undefined`, `null`, or a boolean, which are ignored. (the reason why `style` itself is not used for this purpose is to not special-case the type of value it can have (normally plain attributes can only be primitives, remember?) nor its behavior.)

unlike in React, the property keys are not automatically converted from camelCase to kebab-case, to avoid complications regarding what to do with vendor prefixes and CSS variables. they *do*, however, convert *underscores* to hyphens, to allow you to unquote the keys if you so wish. the property values must be primitives (`undefined | null | boolean | string | number | bigint`); the former three are ignored, the latter three are converted to strings.

be aware that **the resulting string is not checked for validity as a CSS declaration**, as doing so would be far beyond the scope of luxscript. worst case, the styles just won't work, but at least the HTML will still be sound. in any case, the style string *is* properly escaped. also, note that while `Directives.withStylesPlus` can merge two style *objects*, it can't merge a style object with a string nor two strings, since that would require parsing the strings as CSS. in those cases, it simply favors the second over the first.

```tsx
// tsc/components/visua11y-hidden.tsx

import Lux from "luxscript";

const Visua11yHidden: Lux.Component = (_, lux) => {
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

export const Example: Lux.Component = () => {
	return (
		<Visua11yHidden>
			Only non-visual browsers can see this
		</Visua11yHidden>
	);
};

export default Visua11yHidden;
```
```html
<!-- generated/visua11y-hidden.html -->

<span style="clip-path: inset(50%); height: 1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px">Only non-visual browsers can see this</span>
```
