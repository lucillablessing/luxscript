import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter04: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="04">
			<p _="=">
				luxscript provides a system of <i>directives</i>, which are pseudo-attributes or pseudo-props you can
				always attach to any JSX node, but which won't be printed as attributes or accessible as props.
				instead, on HTML elements, they're consumed by luxscript itself to write other attributes on the
				element or to influence its visual output, whereas on custom components, they're accessible under the
				property <code>directives</code> of the <code>lux</code> object to allow passing them down to child
				nodes. they're much like an opposite of <code>$$</code>, which is automatically <em>added</em> by
				luxscript to your props object even though you don't specify it yourself.
			</p>
			<p _="=">
				the most powerful directive, and possibly the one you'll be using most often, is also the one with the
				shortest name: <code>_</code>, the so-called ‘annotation’. all other directives in luxscript apart
				from <code>_</code> have names containing a colon (<code>:</code>). luxscript reserves all such names
				for future use as directives. the current set of directives recognized by luxscript is <code>_</code>,
				<code _="<">class:list</code>, and <code>style:set</code>.
			</p>
			<p _="=">
				if you need to include an attribute on an HTML element that has the same name as a luxscript directive
				(e.g. to put <Cf at="hyperscript">hyperscript code</Cf> on an element with the <code _=">">_</code>
				attribute), just prefix the attribute name with <code>_</code>. so to include a literal
				<code _="<">_</code> attribute, write two underscores: <code>__</code>. (this ‘underscore escape’ only
				takes place on attribute names that are already shaped like directives, meaning either containing a
				colon or consisting exclusively of one or more underscores. if such an attribute name is found and it
				starts with an underscore, that underscore will be stripped. so if you need an attribute name starting
				with one underscore, write it with two; for one with two, write it with three; etc.)
			</p>
			<p _="=">
				the <code>Directives</code> module exposes some functions, all of whose names have the form
				<code _="<">with*</code> or <code>with*Plus</code>. they allow you to transform the directives before
				passing them down, respectively by either replacing the directive's value entirely or by “appending”
				onto it (that is, giving it a value equivalent to the combined effects of the previous and the input,
				favoring the input in case of a conflict).
			</p>
			<p _="=">
				as an example, here's a component that renders a <code>&lt;p/&gt;</code> element with custom
				directives, but always “adding the effect of <code>&lbrace; "display": "none" &rbrace;</code> to the
				<code _="<">style:set</code> directive. (for the purposes of this example, all you need to know about
				<code _="<">style:set</code> is that it renders a plain JavaScript object of CSS styles into a string
				in the <code>style</code> attribute.)
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/paragraph-with-display-none.tsx" first="tsx" then="html" showPath />
			<p _="=">
				the full list of these functions is:
			</p>
			<ul>
				<li _="~">
					<code>withAnnotation(Plus)?</code>: replaces or “appends” to the value of the <code _=">">_</code>
					directive.
				</li>
				<li _="~">
					<code>withClasses(Plus)?</code>: replaces or “appends” to the value of the
					<code _="<">class:list</code> directive.
				</li>
				<li _="~">
					<code>withStyles(Plus)?</code>: replaces or “appends” to the value of the
					<code _="<">style:set</code> directive.
				</li>
			</ul>
		</ChapterLayout>
	);
};

export default Chapter04;
