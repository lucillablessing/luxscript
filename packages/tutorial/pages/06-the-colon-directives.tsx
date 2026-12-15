import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter06: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="06">
			<h2 _="~"><code>class:list</code></h2>
			<p _="=">
				the <code>class:list</code> directive allows you to specify a group of classes in a similar way to how
				<Cf _="<" at="clsx">clsx</Cf>/<Cf at="classnames">classnames</Cf>-style libraries let you do it:
				<code _="<">undefined</code>, <code>null</code>, and booleans are ignored, strings are
				whitespace-cleansed and deduplicated and sorted, iterables are iterated through (and flattened, and
				deduplicated, and sorted), and plain JavaScript objects have their own string keys added if and only
				if the corresponding value is truthy. the result is written to the <code>class</code> attribute, if
				one is not already present. (this directive is quite performant since all the work of converting it to
				a pretty class string is only done once, namely when an HTML element is actually being rendered.)
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/fancy-quote.tsx" first="tsx" then="html" showPath />
			<p _="=">
				(there's nothing magical about the double curly braces in <code>&lt;FancyQuoteWithObject/&gt;</code>;
				that's
				<Cf _="<" at="jsxDoubleCurlyBraces">
					just a JavaScript object literal inside the JSX curly braces
				</Cf>.)
			</p>
			<h2 _="~"><code>style:set</code></h2>
			<p _="=">
				you've already seen the <code>style:set</code> directive in the example for the
				<code _="<">Directives</code> transformation functions, so you have a basic idea of what it does. the
				<code _="<">style:set</code> directive allows you to set styles as a JavaScript plain object, similar
				to React. the object's own properties are converted to a CSS declaration string and written to the
				<code _="<">style</code> attribute if not already present. <code>style:set</code> can also be
				<code _="<">undefined</code>, <code>null</code>, or a boolean, which are ignored.
			</p>
			<p _="=">
				unlike in React, the property keys are not automatically converted from camelCase to kebab-case, to
				avoid complications regarding what to do with vendor prefixes and CSS variables. they <em>do</em>,
				however, convert <em>underscores</em> to hyphens, to allow you to unquote the keys if you so wish. the
				property values must be primitives; string-likes are converted to strings, non-string-likes are
				ignored.
			</p>
			<p _="=">
				be aware that <strong>the resulting string is not checked for validity as a CSS declaration</strong>,
				as doing so would be far beyond the scope of luxscript. worst case, the styles just won't work, but at
				least the HTML will still be valid. in any case, the style string <em>is</em> properly HTML-escaped.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/visua11y-hidden.tsx" first="tsx" then="html" showPath />
		</ChapterLayout>
	);
};

export default Chapter06;
