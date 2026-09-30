import Lux           from "luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import CodeBlock     from "../components/code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter01: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="01">
			<p _="=">
				luxscript lets you define and string together arbitrary snippets of HTML (called
				<Cf _="<" at="reactComponents">components</Cf>, following the nomenclature popularized by React) via
				ordinary JavaScript functions or <code>async</code> functions. the function's return value is the
				HTML markup that will be created.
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
				tree, extend <Cf _="~" chapterN="15">the <code>Traverser</code> class</Cf> instead.
			</p>
			<p _="=">
				once you define a component, you can reuse it in other luxscript components. a component defined by a
				nullary function called <code>Component</code> can be embedded in a JSX expression as
				<code _="<">&lt;Component/&gt;</code>.
			</p>
		</ChapterLayout>
	);
};

export default Chapter01;
