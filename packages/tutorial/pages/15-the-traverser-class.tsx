import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import CodeBlock     from "../components/code-block.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter15: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="15">
			<p _="=">
				<code>Traverser</code> is an abstract class provided by luxscript, which is meant to allow you to
				build custom “reducers” over a luxscript node tree. a class is provided for this purpose rather than a
				function because the callback for such a function and the associated state management would need too
				much complexity. as an example, the built-in internal <code>Treehugger</code> class, which generates
				a sequence of tokens corresponding to a node tree, extends <code>Traverser</code>.
			</p>
			<p _="=">
				the <code>Traverser</code> class is generic, in one type parameter which represents the type of the
				accumulated state. for instance, for the internal <code>Treehugger</code> class, that type is an array
				of tokens.
			</p>
			<p _="=">
				<code>Traverser&lt;T&gt;</code> exposes the following public property:
			</p>
			<ul>
				<li _="~">
					<code>state: T</code> – the state itself;
				</li>
			</ul>
			<p _="=">
				and the following protected getters:
			</p>
			<ul>
				<li _="~">
					<code>
						currentNode: Lux.NodeType | undefined
					</code> – the node currently being traversed;
				</li>
				<li _="~">
					<code>
						htmlMode: "normal" | "void" | "rawText" | "escapableRawText" | "comment" | "foreign" | "text"
					</code> – the “HTML mode” the <code>Traverser</code> is currently in. it represents the type of
					HTML element whose subtree we're currently in. <code>"text"</code> is a special mode which is
					always active under the <code>&lbrace; documentMode: "text" &rbrace;</code> setting and otherwise
					never active;
				</li>
				<li _="~">
					<code>
						parentChain: Lux.NodeType[]
					</code> – the chain of ancestors of the current node, with the node itself (i.e.
					<code _="<">currentNode</code>) at index 0 and higher ancestors at progressively higher indices.
				</li>
			</ul>
			<p _="=">
				it exposes the following constructor:
			</p>
			<ul>
				<li _="~">
					<code>
						constructor(initialState: T, mode: &lt;typeof htmlMode&gt;)
					</code>;
				</li>
			</ul>
			<p _="=">
				and the following public method:
			</p>
			<ul>
				<li _="~">
					<code>
						traverse(children: &lt;typeof what can be passed as children to a JSX node&gt;):
						Promise&lt;void&gt;
					</code> – given a <code>Renderable</code>, or array of them, or promise of one, etc., returns a
					promise that resolves after iterating through all of them and accumulating the state, or rejects
					if any error occurred during traversal. if it resolved, you can then retrieve the accumulated
					state by reading the <code>state</code> property. (note that the object created with
					<code _="<">new LuxTraverser(...)</code>) will become “dirty” with the accumulated state after
					calling this method. to traverse another (unrelated) set of nodes, you'll need to create a new
					instance – calling <code>traverse</code> multiple times on the same <code>Traverser</code> would
					be more like feeding a parser incrementally.)
				</li>
			</ul>
			<p _="=">
				the logic of your custom <code>Traverser</code>-derived class is given through the abstract method
				<code _="<">run</code>:
			</p>
			<ul>
				<li _="~">
					<code>
						run(&lbrace; at, when, it &rbrace;: Lux.TraverserCallbackFrame): void | Promise&lt;void&gt;
					</code>.
				</li>
			</ul>
			<p _="=">
				the sole argument of <code>run</code>, a so-called <code>Lux.TraverserCallbackFrame</code>, is a plain
				JavaScript object containing an easily <code>switch</code>able description of which “event” of node
				tree traversal is currently happening. think of it as an alternative to twenty-odd abstract methods
				each corresponding to one specific “event”.
			</p>
			<ul>
				<li _="~">
					the keys <code>at</code> and <code>when</code> together specify the “event type”.
				</li>
				<li _="~">
					<code>it</code> specifies the payload associated with the “event”. often, this is the currently
					processed node.
				</li>
				<li _="~">
					the state itself is accessible through <code>this.state</code>, and so isn't provided here.
				</li>
			</ul>
			<p _="=">
				the logic of <code>run</code>, which is allowed to be async, should mutate <code>this.state</code> in
				response to the current “event” and optionally throw an error or return a rejecting promise to signal
				that an error has occurred during its traversal.
			</p>
			<h2 _="~"><code>run</code> events</h2>
			<p _="=">
				<code>run</code> is invoked with the following possible <code>Lux.TraverserCallbackFrame</code>s:
			</p>
			<Blank/>
			<CodeBlock file="../files/callback-frames.ts" language="ts" />
			<p _="=">
				for comment, fragment, context, atomic, and virtual nodes, you can get the tag, props, directives, and
				children via the functions from the <code>Node</code> module. for instance,
				<code _="<">Node.tagName</code> would give you the tag name of an atomic or virtual node, as a string
				(other types of nodes would return the empty string). the <code>Node</code> functions along with their
				return types are given below:
			</p>
			<ul>
				<li _="~"><code>Node.tag(it): string | Function</code>;</li>
				<li _="~"><code>Node.tagName(it): string</code>;</li>
				<li _="~"><code>Node.props(it): object | null | undefined</code>;</li>
				<li _="~"><code>Node.directives(it): &lt;directives object&gt; | null | undefined</code>;</li>
				<li _="~"><code>Node.children(it): Lux.Renderable[] | undefined</code>,</li>
			</ul>
			<p _="=">
				where the return type of <code>Node.directives</code> (even if it is <code>null</code> or
				<code _="<">undefined</code>) can always be safely passed to the <code>with*</code> functions from the
				<code _="<">Directives</code> module to apply changes.
			</p>
			<h2>traverser example: node indices</h2>
			<p _="=">
				here's a simple example of a traverser that just prints an entire nested node tree with the nodes'
				numeric indices:
			</p>
			<Blank/>
			<CodeBlock file="../examples/traverser/index-traverser.ts" language="ts" showPath />
			<p _="=">
				to test it, we'll apply it to the <code>BasicLayout</code> component:
			</p>
			<Blank/>
			<CodeBlock file="../examples/basic-layout.tsx" language="tsx" showPath />
			<p _="=">
				here's the result:
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/build/use-index-traverser.ts"
				first="ts"
				then={undefined}
				evaluateRawly
			/>
			<h2>traverser example: footnote order</h2>
			<p _="=">
				here's a practical example of a custom traverser! let's say you have a blog post in which you want to
				map footnotes to string keys, but still want to render them with numbers in the order they appear in
				the post. to achieve this, you can traverse the post twice: once with a custom traverser that ‘scans’
				the post for all footnotes and accumulates their order as it goes, and then the second time actually
				rendering it, with the information about their order passed via a context.
			</p>
			<p _="=">
				we start by declaring the context that the footnote order will go in. it's just a simple object that
				stores the order as an array of footnote keys under its <code>order</code> property.
			</p>
			<Blank/>
			<CodeBlock file="../examples/context/footnote-order-context.ts" language="ts" showPath />
			<p _="=">
				the <code>&lt;Footnote/&gt;</code> component renders a single footnote inline in text, by writing its
				index in the order of all footnotes between square brackets in a superscript. it short-circuits to do
				nothing during the traversal in which we find the order to begin with.
			</p>
			<Blank/>
			<CodeBlock file="../examples/footnote.tsx" language="tsx" showPath />
			<p _="=">
				the <code>&lt;Footnotes/&gt;</code> component renders the list of footnote references on the bottom
				of the blog post, again by taking the order and sorting the footnotes by that order. it also
				short-circuits during the first traversal.
			</p>
			<Blank/>
			<CodeBlock file="../examples/footnotes.tsx" language="tsx" showPath />
			<p _="=">
				here's the blog post we'll be rendering:
			</p>
			<Blank/>
			<CodeBlock file="../examples/blog-post.tsx" language="tsx" showPath />
			<p _="=">
				now we can define the custom traverser that will go through the blog post to figure out the footnote
				order. it will go through each node and, if it's a <code>&lt;Footnote/&gt;</code> component, read its
				<code _="<">name</code> prop to add it to a list of all footnotes in order.
			</p>
			<Blank/>
			<CodeBlock file="../examples/traverser/footnote-traverser.ts" language="ts" showPath />
			<p _="=">
				finally, here is the result!
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/render-blog-post.tsx"
				first="tsx"
				then="html"
				showPath
			/>
		</ChapterLayout>
	);
};

export default Chapter15;
