import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter13: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="13">
			<p _="=">
				luxscript is written entirely in TypeScript restricted to be as sound as possible, and is designed to
				integrate seamlessly with TypeScript in your own projects. but it's also possible to use it without
				TypeScript, if you want to shield your mind from the brainrot of some of TypeScript's design
				decisions, or simply want to skip a compilation step and you don't have the Node.js type stripping
				feature at your disposal either.
			</p>
			<p _="=">
				for the most part, you don't really need to know anything to not use TypeScript with luxscript. you
				just… don't write type annotations. in return, you need to know the API a little better to ensure you
				don't pass values of wrong types, because <strong>most of luxscript doesn't do runtime type
				checking</strong>.
			</p>
			<p _="=">
				a few of the most crucial parts of the rendering cycle <em>do</em> typecheck their values at runtime,
				though, for that little bit of extra protection:
			</p>
			<ul>
				<li _="=">
					the element factory (<code>$</code>, <code>Lux.createElement</code>, etc.) will check that its tag
					is a string or function, and that its props are an object, <code>null</code>, or
					<code _="<">undefined</code>.
					<Blank/>
					<ul>
						<li _="=">
							additionally, it will check that its props are, if an object, then a <i>plain</i> object –
							that is, an object whose prototype is either <code>null</code> or
							<code _="<">Object.prototype</code>. this is to prevent accidentally passing something
							like an array or a promise as props.
						</li>
					</ul>
				</li>
				<li _="=">
					<Cf _="~" chapter="15">the <code>Traverser</code> class</Cf> (and any class extending it) will
					check the type of each traversed item that it touches, ensuring it is a valid
					<code _="<">Lux.Renderable</code>.
				</li>
				<li _="=">
					attributes written on HTML element nodes will be typechecked to ensure they are primitives.
				</li>
				<li _="=">
					the <code>class:list</code> and <code>style:set</code> will also have their values typechecked
					as they're being resolved.
				</li>
				<li _="=">
					the render functions will check the validity of the settings object, which includes type checking.
				</li>
				<li _="=">
					<Cf _="~" chapter="03">
						as mentioned before, function components will check that they didn't return
						<code _="<">undefined</code> nor <code>Promise&lt;undefined&gt;</code>.
					</Cf>
				</li>
			</ul>
			<h2>using luxscript without TypeScript, but with JSX</h2>
			<p _="=">
				you can actually still use TypeScript (program) to transpile JSX, even if you don't want to write it
				in TypeScript (language)! TypeScript can be configured to allow JavaScript (<code>.js</code> and
				<code _="<">.jsx</code>) files in a compilation. see the <Cf chapter="17">recipes</Cf>.
			</p>
			<p _="=">
				if you really don't like TypeScript (program), there's still other ways to transpile JSX. one example
				of an alternative JSX transpiler is <Cf at="babel">Babel</Cf>. the
				<Cf _="<" chapter="17">recipes</Cf> chapter contains an example setup. Babel has some strange quirks,
				though, so really do consider using TypeScript (program) instead.
			</p>
		</ChapterLayout>
	);
};

export default Chapter13;
