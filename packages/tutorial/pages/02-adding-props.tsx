import Lux           from "luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import CodeBlock     from "../components/code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter02: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="02">
			<p _="=">
				you've seen how you can add attributes to HTML elements to include them in the generated HTML. you can
				also specify attributes on <em>custom components</em> (in this context they're more commonly known as
				“<Cf at="reactProps">props</Cf>”). much like attributes on HTML custom elements, you can name them
				pretty much anything you like, although there are a few caveats:
			</p>
			<ul>
				<li _="=">
					JSX attribute syntax is much stricter than HTML attribute syntax. you can only have attribute
					names shaped like JavaScript identifiers, plus hyphens (<code>-</code>) and colons
					(<code>:</code>) in the middle of the name. examples of valid JSX attribute names are
					<code _="<">myAttribute</code>, <code>my-attribute</code>, <code>lux:attribute</code>, and
					<code _="<">_attribute</code>.
				</li>
				<li _="=">
					TypeScript
					<Cf _="<" at="invisibleAttributes">
						doesn't even typecheck attributes whose names aren't JavaScript identifiers
					</Cf>,
					so it's better to avoid using them for TSX projects and stick to JavaScript identifiers only.
				</li>
				<li _="=">
					the names <code>_</code> (a single underscore), <code>$$</code> (two dollar signs), and
					anything containing a colon (<code>:</code>) are reserved for use by luxscript itself.
				</li>
			</ul>
			<p _="=">
				you can avoid all these caveats by always naming your props in camelCase, which is the most common
				convention in React projects.
			</p>
			<p _="=">
				props can be read on the component definition side in two ways. one way might be more familiar to you
				if you're coming from React: the first argument to the function you used to define your component is a
				plain JavaScript object (“associative array”) containing the passed props as its key-value pairs. the
				other way is more similar to <Cf at="astro">Astro</Cf>: skip the first argument, and read the
				<em _="<">second</em> argument, which is conventionally called <code>lux</code> and which is an object
				similar to the <code>Astro</code> global. it contains, among other things, the field
				<code _="<">props</code>, which holds the props object.
			</p>
			<p _="=">
				(if this feels very redundant at first, that's because it kinda is. the need for a
				<code _="<">lux</code> argument comes from needing to pass several more bits of data to components
				than just their props, as you'll see later; and the reason <code>lux</code> isn't the
				<em _="<">only</em> argument is because TypeScript expects JSX frameworks to follow a certain fixed
				React-like API so that it can do its type checking correctly, and part of this API is to provide the
				props object as the first argument to function components. it's actually quite convenient this way,
				though! the first argument is very amenable to destructuring, and to skipping with a
				<code _="<">_</code> binding if you don't need it.)
			</p>
			<p _="=">
				whichever of these two options you choose, if you're working with TypeScript, you additionally need to
				declare the props type of your component as the first argument to the <code>Lux.Component</code> type.
				you can either inline the type or declare it outside your component. in the examples below, I inlined
				the type in the React-like definition and put it outside in the Astro-like definition.
			</p>
			<p _="=">
				here's what this all looks like, put together:
			</p>
			<Blank/>
			<CodeBlock file="../examples/progress-bars.tsx" language="tsx" showPath thenEvaluateAs="html" />
			<p _="=">
				with custom components, you aren't just limited to strings and <code>true</code> as the possible types
				of your prop values: you can pass any JavaScript expression by enclosing it in curly braces. in
				general, curly braces are the way to embed JavaScript expressions anywhere in JSX, whether as a prop
				or as a child to a non-empty node.
			</p>
			<Blank/>
			<CodeBlock file="../examples/progress-bars-dynamic.tsx" language="tsx" showPath thenEvaluateAs="html" />
			<p _="=">
				in fact, as you saw in the example just above, even HTML elements aren't limited to only strings and
				<code _="<">true</code> as attributes! they can actually take any <i>primitive</i>, which luxscript
				defines as the type <code>undefined | null | boolean | string | number | bigint</code>. of these,
				<code _="<">undefined</code>, <code>null</code>, and <code>false</code> will be ignored,
				<code _="<">true</code> will be output as a boolean attribute, and strings, numbers, and bigints
				(the <i>string-like</i> primitives) will be converted to strings. if HTML elements are found having
				attributes of any other type, luxscript will error.
			</p>
		</ChapterLayout>
	);
};

export default Chapter02;
