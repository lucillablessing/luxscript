import Lux           from "luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter05: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="05">
			<p _="=">
				the directive <code>_</code>, the so-called <i>annotation</i>, probably has more functionality than
				any other single feature of luxscript. it's inspired by HTML shorthand languages that let you write
				things like <code>main#main-content.mobile</code> for
				<code _="<">main id="main-content" class="mobile"</code>. it's best explained with an example:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/underscore-demo.tsx" first="tsx" then="html" showPath />
			<p _="=">
				in other words, <code>_</code> can modify the layout of the output HTML nodes and easily add IDs and
				classes.
			</p>
			<p _="=">
				the processing of <code>_</code> is done in three steps:
			</p>
			<ul>
				<li _="=">
					first, we try to coerce it into a string or an array of strings. deeper arrays are flattened,
					<code _="<">undefined</code>, <code>null</code>, and <code>false</code> are ignored, and
					<code _="<">true</code> is translated to the string <code>.&amp;</code> (more on that below). in
					particular, this means that you can apply multiple annotations by just passing a tuple. if we end
					up with an array, we merge the annotation effects of each element. space-separated strings are
					also split on whitespace.
				</li>
				<li _="=">
					in each string, we first strip it of special sigils at the beginning or the end (or both). these
					sigils control layout details, overriding the default layout of an HTML element as determined by
					heuristics. the current list of these sigils is
					<code _="<">~ = | ^ &lt; &gt; &lbrace; &rbrace; $</code>. you've already seen <code>|</code> in
					the example above; for the rest, see below.
				</li>
				<li _="=">
					the remaining string is expected to be composed of segments beginning with either
					<code _="<">#</code> or <code>.</code>, which apply IDs and classes respectively. the first
					segment may lack a prefix, in which case <code>.</code> is assumed. you can't pass multiple IDs;
					if you mistakenly do, luxscript will error. these segments may contain placeholders; these consist
					of either <code>&amp;</code> or <code>*</code> followed by any number of <code _=">">+</code>
					characters. their meaning is explained below. segments may also be empty (just <code>#</code> or
					<code _="<">.</code> with no name after it) as a shorthand for the placeholder <code>&amp;</code>.
				</li>
			</ul>
			<p _="=">
				note also that <strong _="~">the <code>_</code> directive only adds IDs and classes if there is no
				<code _="<">id</code> or <code>class</code> attribute already specified</strong>. bare
				<code _="<">id</code> and <code>class</code> attributes work normally, and take precedence. (yes, you
				can write <code>class</code> as an attribute in JSX! it used to
				<Cf _="<" at="jsxNoClassAttribute">not be possible in older versions</Cf>, but nowadays it works just
				fine. <code>class</code> can also be an object key in plain JavaScript!)
			</p>
			<p _="=">
				by the way, if you want to attach the <code>_</code> directive to a <em _=">">fragment</em>
				(a <code>&lt;&gt;</code>…<code>&lt;/&gt;</code> thingy), you can do so by explicitly rendering the
				<code _="<">Fragment</code> component (that is,
				<code _="<">&lt;Fragment _=&lbrace;…&rbrace;&gt;…&lt;/Fragment&gt;</code>), which is what
				<code _="<">&lt;&gt;</code>…<code>&lt;/&gt;</code> really does under the hood.
				<code _="<">Fragment</code> is also known as <code>_</code>, to be a bit less intrusive, in which case
				the invocation looks a little funny: <code _="<">&lt;_ _=&lbrace;…&rbrace;&gt;…&lt;/_&gt;</code>.
				two underscores with wildly different meanings!
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/underscore-fragment.tsx" first="tsx" then="html" showPath />
			<p _="=">
				(if you do end up invoking <code>Fragment</code> under the name <code>_</code>, then beware of
				components in which you access only the second argument, skipping the first argument by calling it
				<code _="<">_</code>. in that case, this <code>_</code> will shadow the <code _=">">Fragment</code>
				<code>_</code>, leaving you with very cryptic TypeScript error messages, or even more cryptic
				luxscript runtime errors if you're not using TypeScript.)
			</p>
			<h2>layout sigils</h2>
			<p _="=">
				the example below demonstrates the effects of all the layout sigils:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/underscore-layouts.tsx" first="tsx" then="html" showPath />
			<p _="=">
				the <code>&lt;</code> and <code>&gt;</code> sigils are a neater way to deal with JSX's rules for
				whitespace collapse, which I myself don't fully understand. it seems that JSX entirely removes
				whitespace at the beginning and end of a node, and, if the whitespace contains a newline(?), also
				between two nodes or between a node and text; other cases of whitespace seem to be collapsed to a
				single space character. the established practice in React when a space is wanted but JSX removes it
				is
				<Cf _="<~" at="reactSpace">
					to include an additional text node via <code>&lbrace;" "&rbrace;</code>
				</Cf>,
				but this can be ugly. you can instead add a <code>&lt;</code> sigil to a node to emit an additional
				space before it, or <code>&gt;</code> to emit one after it, or both.
			</p>
			<p _="=">
				the <code>&lbrace;</code> and <code>&rbrace;</code> sigils serve the same purpose as
				<code _="<">&lt;</code> and <code>&gt;</code> respectively, but for adding spaces <em>inside</em> an
				element, and are intended mainly for adding spaces around HTML comment delimiters. (as in the example
				above, you can write HTML comments with the
				<Cf _="<~" chapter="14">built-in <code>&lt;Comment/&gt;</code> component</Cf>.)
			</p>
			<p _="=">
				the <code>$</code> sigil is mostly useful to add line breaks in HTML source code after a
				<code _="<">&lt;br/&gt;</code> element. there's also a neat trick to add manual line breaks to your
				HTML, namely by rendering an empty fragment with a <code>$</code> sigil. <code>$</code> has a somewhat
				special behavior relative to other line breaks, such as the ones inserted by <code>|</code>: normally,
				line breaks are “collapsed”, meaning blank lines and lines that would consist entirely of whitespace
				are stripped from the output entirely (this behavior is what prevents empty fragments from rendering a
				blank line, for instance), but line breaks made with the <code>$</code> sigil are special in that they
				are never stripped. this means you can use the empty fragment trick with a <code>$</code> sigil to
				create blank lines if you so wish.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/dollar-fragment.tsx" first="tsx" then="html" showPath />
			<p _="=">
				note that if a single <code>_</code> directive combines multiple mutually contradictory sigils in one
				string, such as <code>_="|~"</code>, the result is unreliable: it could change unexpectedly between
				versions of luxscript. don't do it if you want consistent output. on the other hand,
				<em _="<">multiple</em> <code>_</code> directives (e.g. a tuple, or the output of
				<code _="<">Directives.withAnnotationPlus</code>) with contradictory sigils very much do have
				well-defined behavior: they favor the last one, which in the case of
				<code _="<">Directives.withAnnotationPlus</code> is the annotation supplied in the second argument.
			</p>
			<p _="=">
				also note that, while luxscript does split <em>literal</em> strings on newlines, this is rarely what
				you want, since it doesn't include the whole extent of JSX's whitespace processing. a lot of the time,
				such strings are an indication of poor component design. if you want to output several lines with the
				correct indentation, what you're more likely looking for is to <em>pass several strings in an array of
				child nodes</em> with the layout set to “block mode” using the <code>|</code> sigil if necessary.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/multiline.tsx" first="tsx" then="html" showPath />
			<p _="=">
				luxscript also splits <em>attribute values</em> on newlines, and in this case, they <em>are</em> the
				usual way of pretty-printing them across multiple lines, e.g. for multiline
				<Cf _="<" at="hyperscript">hyperscript</Cf> code or the <code>d</code> attribute in inline SVG. this
				is because attribute values don't support non-primitives, nor are there layout sigils per-attribute.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/svg-path.tsx" first="tsx" then="html" showPath />
			<h2>placeholders for IDs and classes</h2>
			<p _="=">
				placeholders for IDs and classes (<code>&amp;</code>, <code>*</code>, <code>&amp;+</code>,
				<code _="<">*+</code>, etc.) are replaced with the tag name of either the current element (if no
				pluses are given) or one of its ancestors (walking “up” the node tree as many times as there are
				pluses). the difference between <code>&amp;</code> and <code>*</code> is that <code _=">">&amp;</code>
				ignores native HTML elements when going up the tree, while <code>*</code> does not. in either case,
				the name found is converted to kebab case. this is useful for generating class names for methodologies
				such as <Cf at="bem">BEM</Cf>, especially when combined with the shorthand of using an empty segment
				to mean <code>&amp;</code>, or even setting the whole <code>_</code> directive as a boolean attribute
				to mean <code>.&amp;</code>.
			</p>
			<p _="=">
				the tag names of HTML elements are their literal tag names. the tag name of a custom component is
				defined as the <code>name</code> property of their defining function, which is assigned either from a
				named function expression or declaration (e.g. <code>export default function Text()</code>) or by
				assigning a function expression to a variable (e.g. <code>const Text = () =&gt;</code>). any other
				kind of JSX node, including ones made from anonymous functions, have an empty string as their tag
				name. such nodes will be skipped in the parent chain.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/placeholder-demo.tsx" first="tsx" then="html" showPath />
		</ChapterLayout>
	);
};

export default Chapter05;
