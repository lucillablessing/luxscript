import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter14: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="14">
			<p _="=">
				luxscript comes with a handful of built-in function components. you've encountered one of them before,
				<code _="<">&lt;Doctype/&gt;</code>. another interface to special HTML constructs is
				<code _="<">&lt;Comment/&gt;</code>, allowing you to add HTML comments, and
				<code _="<">&lt;Fragment/&gt;</code> (aka <code>&lt;_/&gt;</code>), which is the way to add directives
				to a JSX fragment.
			</p>
			<p _="=">
				these exist because TypeScript JSX only allows non-empty lowercase strings and function components,
				and are admittedly very boring. but luxscript also comes with a few other components that are a little
				more interesting.
			</p>
			<h2 _="~"><code>&lt;If/&gt;</code> and <code>&lt;Else/&gt;</code></h2>
			<p _="=">
				the idiomatic way to render something conditionally in React JSX is
				<Cf _="<~" at="reactIf">
					to write a ternary expression inside curly braces or to use <code>if</code> statements
				</Cf>.
				but the latter are full-on <em>statements</em> in JavaScript, not <em>expressions</em>, and the former
				look ugly a lot of the time. luxscript offers yet another alternative – the
				<code _="<">&lt;If/&gt;</code> component:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/even-or-odd.tsx" first="tsx" then="html" showPath />
			<p _="=">
				<code>&lt;If/&gt;</code> takes the optional props <code>true</code> and <code>false</code> (yes, those
				are valid prop names in modern JSX!) and uses them to check an “if condition”. for the “if condition”
				to be satisfied,
			</p>
			<ul>
				<li _="~">if <code>true</code> is supplied, its value must be truthy;</li>
				<li _="~">if <code>false</code>is supplied, its value must be falsy.</li>
			</ul>
			<p _="=">
				(the idea is that <code>&lt;If true=&lbrace;condition&rbrace; /&gt;</code> looks kinda like
				<code _="<">if (true === condition)</code>.)
			</p>
			<p _="=">
				if the “if condition” is satisfied, <code>&lt;If/&gt;</code> will render all of its children that are
				not <code>&lt;Else/&gt;</code> nodes; otherwise, it will render <em>only</em> the
				<code _="<">&lt;Else/&gt;</code> nodes. in particular, if there are no
				<code _="<">&lt;Else/&gt;</code> nodes, it will render its children if its condition is satisfied and
				nothing otherwise. the idiomatic way to write conditional logic with <code>&lt;If/&gt;</code> is to
				have just one <code>&lt;Else/&gt;</code> node as the last child, or none at all, but you can
				technically have any number of them and anywhere.
			</p>
			<p _="=">
				<code>&lt;If/&gt;</code> has one disadvantage over the “normal” ways of writing conditions in JSX
				(that is, <code>if</code> statements or ternaries), namely that TypeScript won't do type narrowing.
				in a way, that makes sense, since the entire node tree visible in the definition of a component is
				evaluated at the time that component is being rendered, and it's only the <em>invocation</em> of
				function components that's delayed, so <code>&lt;If/&gt;</code> isn't lazy in the same way that
				operators like the ternary are. still, sometimes it sucks, and very occasionally there's no way around
				it. in that case, you might need to resort to classic methods of conditional rendering.
			</p>
			<p _="=">
				also, keep in mind that <code>&lt;If/&gt;</code> only reacts to <code>&lt;Each/&gt;</code> nodes that
				are its <em>direct</em> children. any <code>&lt;Each/&gt;</code> node whose direct parent isn't an
				<code _="<">&lt;If/&gt;</code> node simply behaves like a <code>&lt;Fragment/&gt;</code>.
			</p>
			<h2 _="~"><code>&lt;Each/&gt;</code></h2>
			<p _="=">
				similarly to <code>&lt;If/&gt;</code>, <code>&lt;Each/&gt;</code> exists to make prettier JSX. the
				idiomatic way to loop through an array of items and render some JSX for each one in React is
				<Cf _="<~" at="reactEach">
					to open a curly brace expression and use <code>Array.prototype.map</code>
				</Cf>,
				which again is quite ugly. (<code>for</code>-<code>of</code> loops don't even work here as an
				alternative unless you're willing to <code>.push</code> to an array… yuck!)
			</p>
			<p _="=">
				<code>&lt;Each/&gt;</code> uses the render pattern mentioned in the
				<Cf _="<" chapter="03">children chapter</Cf>: its children are <em>functions</em> that will be
				invoked with a special input generated from each item of the iterable passed into the
				<code _="<">in</code> prop of <code>&lt;Each/&gt;</code>. this input is a plain JavaScript object with
				the current item itself under <code>it</code>, the current index under <code>index</code>, and a few
				extra properties inspired by Angular's
				<Cf _="<~" at="angularFor"><code>@for</code> template block</Cf>:
			</p>
			<ul>
				<li _="~">
					<code>count</code>: the total number of items processed;
				</li>
				<li _="~">
					<code>first</code>: <code>true</code> if and only if this is the first item;
				</li>
				<li _="~">
					<code>last</code>: <code>true</code> if and only if this is the last item;
				</li>
				<li _="~">
					<code>even</code>: <code>true</code> if and only if this is an item at an even index (0, 2, 4, …);
				</li>
				<li _="~">
					<code>odd</code>: <code>true</code> if and only if this is an item at an odd index.
				</li>
			</ul>
			<p _="=">
				here's an example of a completely overengineered way to render a zebra table. for a real website, just
				use the CSS <code>:nth-child(even)</code> and <code>:nth-child(odd)</code> selectors.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/fancy-table.tsx" first="tsx" then="html" showPath />
		</ChapterLayout>
	);
};

export default Chapter14;
