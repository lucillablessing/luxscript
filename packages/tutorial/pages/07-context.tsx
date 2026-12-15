import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import CodeBlock     from "../components/code-block.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter07: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="07">
			<p _="=">
				luxscript supports a simple flavor of <Cf at="reactContext">React-style context</Cf>, for passing
				data deeply down an element subtree without the need to pass it through every component on the way.
				context works a little like CSS styles: once applied to a node in the tree, it's available in the
				entire subtree except in sub-sub-trees where it's overridden by a different value for the same
				context.
			</p>
			<p _="=">
				to create a context, call the <code>createContext</code> function from the top-level module, with an
				optional string argument which is the name of the context used in error messages if something goes
				wrong. if you're using TypeScript, annotate it with the type of the context payload (typically an
				object with some specific shape, but any JavaScript value works; objects are just common to make them
				easy to extend later).
			</p>
			<Blank/>
			<CodeBlock file="../examples/context/form-id-context.ts" language="ts" showPath />
			<p _="=">
				as you can see, <code>createContext</code> returns a plain JavaScript object with two properties:
				<code _="<">layer</code>, a component that can provide a value for the context within its subtree via
				its <code>value</code> prop, and <code>use</code>, a function which a component can call to retrieve
				the (most “local”) value of the context. <code>use</code> returns a promise, which resolves to a
				context value if one exists in the subtree (that is, if the current component is a child of a
				<code _="<">layer</code> for the context) and rejects otherwise. components that use it should be
				declared as <code>async</code> and <code>await</code> the value. if you don't want a component to
				always fail to render outside a given context, you can put the <code>use</code> call inside a
				<code _="<">try</code>-<code>catch</code> block.
			</p>
			<p _="=">
				<code>use</code> takes one argument, namely the <code>lux</code> object of the current component. you
				can think of it as an ID that ensures multiple rendering jobs executing in parallel don't get their
				contexts mixed up with one another. if you're coming from React, note that
				<strong _="<~"><code>use</code> is not a “hook”</strong> (luxscript doesn't have hooks; all luxscript
				components are stateless, since HTML rendering happens statically); its name is a nod to React's
				<Cf _="<~" at="reactUseContext"><code>useContext</code></Cf>, but the similarity is only in its API.
			</p>
			<p _="=">
				here's an example of usage of the above context:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/form-id.tsx" first="tsx" then="html" showPath />
			<p _="=">
				(form elements already belong to the form they're part of by default, so this context is not very
				useful in practice. but it is a neat example of how this automatic behavior of
				<code _="<">&lt;form&gt;</code> can be recreated with luxscript logic!)
			</p>
			<h2>nested contexts</h2>
			<p _="=">
				a nested context overrides any value given by contexts above it. it's also possible for a context to
				use the value of the context above to define its own value.
			</p>
			<p _="=">
				here's an example of nested contexts used to create a custom <code>&lt;section&gt;</code> component
				that auto-increments its own heading level:
			</p>
			<Blank/>
			<CodeBlock file="../examples/context/heading-level-context.ts" language="ts" showPath />
			<Blank/>
			<DualCodeBlock file="../examples/heading-level.tsx" first="tsx" then="html" showPath />
		</ChapterLayout>
	);
};

export default Chapter07;
