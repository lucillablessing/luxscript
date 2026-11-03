import Lux           from "luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import CodeBlock     from "../components/code-block.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter12: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="12">
			<p _="=">
				up to this point, almost all luxscript examples in this documentation were written in JSX. but JSX is
				just a syntax extension that transpiles to plain JavaScript, so it's possible to use luxscript
				without JSX. this is useful if you want to avoid needing a transpilation step – for instance,
				<Cf _="<~" at="nodeTypeStripping">Node.js supports executing <code>.ts</code> files</Cf>, but not
				<code _="<">.tsx</code> files.
			</p>
			<p _="=">
				to use luxscript without JSX, you ought to know what JSX transpiles to. a JSX expression such as the
				following:
			</p>
			<Blank/>
			<CodeBlock file="../examples/jsx-example.tsx" language="tsx" />
			<p _="=">
				transpiles exactly to this:
			</p>
			<Blank/>
			<CodeBlock file="../examples/jsx-example.js" language="js" />
			<p _="=">
				(that's why TypeScript requires you import <code>Lux</code> when using JSX even if there are no
				references to the name <code>Lux</code> in the file.)
			</p>
			<p _="=">
				more specifically, a JSX node transpiles to a call of a so-called <i>element factory</i> (here called
				<code _="<">Lux.createElement</code>), with the following arguments:
			</p>
			<ol start={0}>
				<li _="=">
					the first argument to the element factory is the <i>tag</i>, which is a string in the case of
					lowercase element names (as in the example above: <code>&lt;a/&gt;</code> becomes
					<code _="<">"a"</code>) or the variable itself in all other cases (so
					<code _="<">&lt;Component/&gt;</code>) would become <code>Component</code>, not the string
					<code _="<">"Component"</code>).
					<Blank/>
					<ul>
						<li _="=">
							the tag can actually also be a sequence of identifiers separated by periods. those cases
							will also transpile to variable references rather than strings, even if they're lowercase:
							<code _="<">&lt;tag.name/&gt;</code> transpiles to a factory call with
							<code _="<">tag.name</code> as the tag.
						</li>
						<li _="=">
							JSX fragments (<code>&lt;&gt;</code>…<code>&lt;/&gt;</code>) are just JSX nodes with an
							implicit <code>Lux.Fragment</code> tag (equivalent to
							<code _="<">&lt;Lux.Fragment&gt;</code>…<code>&lt;/Lux.Fragment&gt;</code>).
						</li>
						<li _="=">
							if you recall, <code>Lux.Fragment</code> is also known as <code>_</code>, so you can also
							write <code>&lt;_&gt;</code>…<code>&lt;/_&gt;</code>.
						</li>
					</ul>
				</li>
				<li _="=">
					the second argument is usually the object of all passed attributes or props (as written in the
					JSX, so including potential directives, and not including <code>$$</code>).
					<Blank/>
					<ul>
						<li _="=">
							however, if no props were given, <code>null</code> will be passed instead of an empty
							object literal. this is probably an optimization to avoid pointlessly allocating too many
							empty objects.
						</li>
						<li _="=">
							JSX transpilation will always generate this <code>null</code>, even for nullary (heh)
							function components. conversely, TypeScript will complain if you don't include it in
							“handwritten” non-JSX luxscript code.
						</li>
					</ul>
				</li>
				<li _="=">
					any arguments after those two are variadic: those are the children of the node. they can be other
					nodes, or strings, or anything else that <Cf chapterN="03">can be passed as children to JSX</Cf>.
				</li>
			</ol>
			<p _="=">
				this is all you need to know to use luxscript without JSX!
			</p>
			<p _="=">
				as you've seen in the <Cf chapterN="08">Picoparser section on forwarded components</Cf>, the element
				factory is also available under the named import <code>$</code>. this name is recommended over
				<code _="<">Lux.createElement</code> for “handwritten” non-JSX luxscript code.
			</p>
			<h2>special tags</h2>
			<p _="=">
				when you're working with non-JSX, the tag type (the type of things you can pass as the first argument
				to <code>$</code>/<code>Lux.createElement</code>) is actually even wider than just non-empty strings
				or function components. (but <i>pssst</i>, don't tell TypeScript; non-empty strings and function
				components are still the only things <em>JSX</em> allows you to pass there!)
			</p>
			<ul>
				<li _="=">
					you can pass an <em>empty</em> string as the tag to make a fragment, instead of
					<code _="<">Lux.Fragment</code> or <code>_</code>. this makes for a nice parallelism to the
					<code _="<">&lt;&gt;</code>…<code>&lt;/&gt;</code> syntax sugar.
				</li>
				<li _="=">
					one notable type <em>not</em> allowed for the tag is <code>undefined</code>. this is intentional:
					it's to prevent an error with JSX configuration in your project where the fragment factory comes
					out to <code>undefined</code>, usually due to a misspelled property on the <code _=">">Lux</code>
					module.
				</li>
			</ul>
			<p _="=">
				here's a basic example, a JSX-less way to write the <code>&lt;BasicLayout/&gt;</code> components in
				JSX-less luxscript:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/jsxless/basic-layout.ts" first="ts" then="html" showPath />
			<h2>when TypeScript fails you</h2>
			<p _="=">
				occasionally, for some reason, TypeScript fails to infer the type parameters of <code>$</code>. in
				that case, you can provide them manually, they are the same as the type parameters of
				<code _="<">Lux.Component</code>:
			</p>
			<ol start={0}>
				<li _="=">
					the first is the type of the props object (except it must always be a subtype of
					<code _="<">&lbrace;&rbrace;</code>, so this type is <code _="<">&lbrace;&rbrace;</code> even if
					the real props argument to <code>$</code> is <code>null</code>; trust me, it works out);
				</li>
				<li _="=">
					the second is the type of the chi ldren.
				</li>
			</ol>
			<p _="=">
				one case I came across that required this was a rewrite of <code>dollar-br.tsx</code> in no-JSX form:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/jsxless/dollar-br.ts" first="ts" then="html" showPath />
			<p _="=">
				hopefully, as TypeScript evolves, this section of the docs will no longer be necessary. but as long as
				TypeScript continues to be a source of headaches and confusion, may this be one extra tool in your
				toolbox.
			</p>
		</ChapterLayout>
	);
};

export default Chapter12;
