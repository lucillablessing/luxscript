import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import CodeBlock     from "../components/code-block.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter01: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="01">
			<p _="=">
				luxscript lets you define and string together arbitrary snippets of HTML (called
				<Cf _="<" at="reactComponents">components</Cf>, following the nomenclature popularized by React) via
				ordinary JavaScript functions or <code>async</code> functions. the function's return value is the
				HTML markup that will be created. if you're coming from React, note that luxscript only supports
				components defined as functions; <strong>class components are not supported</strong>.
			</p>
			<p _="=">
				the simplest possible component is a nullary function that returns some JSX. if you're using
				TypeScript, annotate such a function with the type <code>Lux.Component</code>. you can skip this type
				annotation if your function takes no arguments and you don't need the function's return type to be
				checked.
			</p>
			<Blank/>
			<CodeBlock file="../examples/hello.tsx" language="tsx" showPath />
			<p _="=">
				components should be pure functions, without side effects. <strong>don't use side effects in
				components to reduce the entire component tree to compute some property of it</strong>. that would be
				like calculating the length of an array of <code>MyCustomClass</code> objects by making a global
				counter and incrementing it in the class's constructor. if you have the need to reduce a component
				tree, extend <Cf _="~" chapter="15">the <code>Traverser</code> class</Cf> instead.
			</p>
			<p _="=">
				once you define a component, you can reuse it in other luxscript components. a component defined by a
				nullary function called <code>Component</code> can be embedded in a JSX expression as
				<code _="<">&lt;Component/&gt;</code>.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/three-hellos.tsx" first="tsx" then="html" showPath />
			<p _="=">
				(you don't have to <code>export default</code> your components, nor do you have to name them. I do the
				latter throughout examples in this documentation for two reasons: firstly, because TypeScript has no
				syntax to <code>export default</code> a value and also type-annotate it at the same time, and
				secondly, because luxscript reads the <code>name</code> property of function components for some
				purposes such as error messages. luxscript handles anonymous functions as components just fine,
				though.)
			</p>
			<p _="=">
				as a rule of thumb,
				<strong _="<~"><Cf at="renderNotCall">don't call components – render them</Cf></strong>:
				write <code>&lt;Component/&gt;</code>, not <code>Component()</code>. luxscript components are lazy –
				their functions only get called when the renderer decides it needs to render them – and
				<em _="<">need</em> to be lazy for its various features to work correctly, such as
				<Cf _="<" at="functionColors">solving the function-coloring problem</Cf>. if you're using TypeScript
				and have typed your component as <code>Lux.Component</code>, it won't even be possible to call them
				yourself.
			</p>
			<p _="=">
				it's <strong>strongly recommended</strong> to give your components names in PascalCase, or at least
				ones that start with an uppercase letter. this is not a luxscript convention; it's a JSX convention.
				JSX treats names starting with a lowercase letter as HTML tags (and transpiles them to plain strings),
				but names starting with an uppercase letter as custom components. you can ignore this convention only
				if you're <Cf chapter="12">not using JSX in your own project</Cf> and your project isn't a library
				you expect others to use.
			</p>
			<p _="=">
				if you're working with JSX, be aware also of the other
				<Cf _="<" at="jsxAintHtml">differences between JSX and HTML</Cf>. JSX is closer to XML than to HTML,
				so it lacks quirks of HTML parsing such as self-closing elements (in JSX, you must write
				<code _="<">&lt;img/&gt;</code> with the trailing slash) or implicit start or end tags (in JSX, you
				must close a <code>&lt;li&gt;</code> before starting another <code>&lt;li&gt;</code>). also, a single
				JavaScript value may only be exactly one JSX element: if you need multiple (or zero), wrap them in
				<code>&lt;&gt;</code> and <code>&lt;/&gt;</code> – this is called a <i>JSX fragment</i>.
			</p>
			<p _="=">
				you can add attributes to your HTML as usual. in the output, they will be sorted nicely (mostly
				alphabetically, but with some exceptions for a more natural order):
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/disabled-button.tsx" first="tsx" then="html" showPath />
			<p _="=">
				note that the exact formatting of the source was ignored in the output. this is an inherent
				consequence of “delegating” the parsing to TypeScript's JSX parser, which
				<Cf _="<" at="jsxIgnoresSpace">throws away such information</Cf>. but it's also intentional: it allows
				you to format your code independently of your output, while still allowing you to control your
				output's formatting. <Cf chapter="05">more on that later</Cf>. (also note that luxscript can
				distinguish between boolean attributes like <code>disabled</code> and value attributes like
				<code _="<">type</code>: attributes without a value are transpiled in JSX to a property with value
				<code _="<">true</code>, and luxscript's renderer correctly recognizes that case and writes a boolean
				attribute in the target HTML.)
			</p>
			<p _="=">
				both text content and attributes of HTML elements are properly escaped. by default, they both use the
				minimal possible escaping strategy (HTML text only escapes <code>&lt;</code> to
				<code _="<">{"&amp;lt;"}</code> and <code>&amp;</code> to <code>{"&amp;amp;"}</code>; attributes only
				escape <code _="<">&quot;</code> to <code>{"&amp;quot;"}</code> and <code>&amp;</code> to
				<code _="<">{"&amp;amp;"}</code>), but you can also set up additional escaping if you want, such as
				<code _="<">&gt;</code> to <code>{"&amp;gt;"}</code> if you seek balance. see
				<Cf _="<" chapter="11">the chapter on renderer settings</Cf> for an explanation of how.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/html-escaping.tsx" first="tsx" then="html" showPath />
			<p _="=">
				note that luxscript handles the escaping of <code>&amp;</code> “smartly”: if it's part of a valid
				character reference, it will be left intact; otherwise, it will be escaped to
				<code _="<">{"&amp;amp;"}</code>. this makes the encoding idempotent, and in the majority of cases is
				a more useful option than always encoding <code>&amp;</code>.
			</p>
			<p _="=">
				luxscript also knows the void elements of HTML:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/picture-with-script.tsx" first="tsx" then="html" showPath />
			<p _="=">
				note that <code>&lt;img&gt;</code> was written with an end tag in the JSX, but was printed as a void
				element in the HTML. on the flipside, <code>&lt;script&gt;</code> was outputted with an end tag,
				despite appearing in the JSX as a self-closing tag. this is because JSX doesn't have the concept of
				void elements (in JSX, like XML, a self-closing tag is equivalent to a start tag immediately followed
				by the matching end tag). in fact, it's quite idiomatic in JSX to use the self-closing notation for
				non-void elements as a shorthand for empty elements, so dig in! also, note that if you
				<em _="<">do</em> attempt to pass children to an HTML void element (like
				<code _="<">&lt;br&gt;some text&lt;/br&gt;</code>), luxscript will recognize that
				and report an error.
			</p>
			<p _="=">
				finally, luxscript knows about the <i>raw text elements</i> (<code>&lt;script&gt;</code> and
				<code _="<">&lt;style&gt;</code>), <i>escapable raw text elements</i> (<code>&lt;title&gt;</code> and
				<code _="<">&lt;textarea&gt;</code>), and a <em>little</em> about <i>foreign elements</i>.
				specifically, it knows that the <code>&lt;svg&gt;</code> and <code>&lt;math&gt;</code> elements
				contain foreign elements inside of themselves, and in fact assumes that elements are foreign if and
				only if they are one of those two elements or a descendant of them. as with void elements, special
				rendering rules apply to all these element classes:
			</p>
			<ul>
				<li>
					raw and escapable raw text elements can't contain other elements as children, and luxscript will
					report an error in such a case (they still can contain text, though), the former will additionally
					not HTML-escape their contents;
				</li>
				<li>
					foreign elements will render as self-closing by default if and only if they're empty.
				</li>
			</ul>
			<Blank/>
			<DualCodeBlock file="../examples/element-types.tsx" first="tsx" then="html" showPath />
		</ChapterLayout>
	);
};

export default Chapter01;
