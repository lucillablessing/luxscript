import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import CodeBlock     from "../components/code-block.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter10: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="10">
			<p _="=">
				once you have some luxscript components, you probably want to render them to HTML. luxscript provides
				a few functions to do so, all in the <code>Renderer</code> module.
			</p>
			<p _="=">
				if you just want to render a single luxscript component, use the <code>render</code> function. it
				takes a luxscript node tree (the value of a luxscript JSX expression) and returns a promise. if no
				errors happen during evaluation of the node tree, this promise resolves to a string of HTML.
				otherwise, it rejects. (recall that a luxscript JSX expression does not <em>itself</em> invoke its
				components as functions; they are evaluated lazily, only once a tree is <em>traversed</em> in some
				form, e.g. during rendering.) <code>render</code>can optionally take a second argument, which is a
				“renderer settings” object. this is not explained here, but rather in
				<Cf _="<" chapter="11">the next chapter</Cf>.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/build/render-single.ts"
				first="ts"
				then="html"
				showPath
				evaluateRawly
			/>
			<p _="=">
				(<code>$(Hello, null)</code> is the JSX-less way to write <code>&lt;Hello/&gt;</code>; the
				<code _="<">null</code> means no props. see more about JSX-less luxscript in
				<Cf _="<" chapter="12">the corresponding chapter</Cf>.)
			</p>
			<p _="=">
				if you want to render many luxscript components, as will often be the case if you're generating a
				whole website, use the <code>renderSite</code> or <code>runSite</code> functions.
				<code _="<">renderSite</code> takes the same optional second argument as <code>render</code> (that
				is, a renderer settings object); however, its first argument is not a JSX expression, but rather a
				plain JavaScript object with arbitrary string keys and nullary
				<em _="<">luxscript function components</em> as values. again, the values are
				<em _="<">the functions themselves</em>, not their JSX (<code>Component</code>, not
				<code _="<">&lt;Component/&gt;</code>). luxscript will attempt to render each one by passing it empty
				props and children (i.e. turning each <code>Component</code> into <code>&lt;Component/&gt;</code>)
				and will return a promise that resolves to a new object with the same keys and with the rendered HTML
				strings as values. if any component fails to render, the promise will reject.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/build/render-multiple.ts"
				first="ts"
				then="json"
				showPath
				evaluateRawly
			/>
			<p _="=">
				<code>runSite</code> is similar to <code>renderSite</code>, except instead of returning the plain
				object itself, it accepts yet another argument, namely a callback to be executed for each <code>(key,
				value)</code> pair of the object resolved by <code>renderSite</code>. the intended use of this is to
				write files. the callback may be async. we've seen an example of this at the very beginning of this
				tutorial; here it is again:
			</p>
			<Blank/>
			<CodeBlock file="../examples/build/my-build-script.ts" language="ts" showPath />
			<p _="=">
				luxscript doesn't currently provide any higher-level mechanisms than <code>runSite</code> for
				generating HTML files. the idea is to keep it simple and to hand the power over what's happening with
				your project files to <em>you</em>. also, this way luxscript itself can be independent of Node.js or
				any other one specific JavaScript runtime. you can in theory even use luxscript in browsers, if
				you're a true mad scientist! (though if you do take that route, be aware that luxscript's source code
				contains JavaScript features that might still be considered “newly available”. consider downleveling,
				bundling, and minifying luxscript if you <em>really</em> want to do this, though in that territory
				you're on your own.)
			</p>
		</ChapterLayout>
	);
};

export default Chapter10;
