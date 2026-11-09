import Lux           from "luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import CodeBlock     from "../components/code-block.tsx";
//import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter16: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="16">
			<p _="=">
				some frontend frameworks ship with type definitions with HTML elements themselves: they specify, in
				the form of TypeScript types, what attributes can go on what HTML tags and what values they can take
				if so. this can go a long way towards ensuring the HTML validity of your project.
			</p>
			<p _="=">
				if you're using TypeScript in your own project, luxscript supports an additional compatibility with
				such HTML-element-level type definitions. it very much does not come with such type definitions itself
				(that would be very much against its goals of being small and resistant to changes in the HTML spec),
				but it <em>does</em> let you plug in such definitions from another source. an example of an npm
				package of such typings is <Cf at="domTypes">dom-types</Cf>, which we'll be using in this chapter's
				examples.
			</p>
			<p _="=">
				to opt in to this feature, you need a TypeScript object type (or interface) whose keys are allowed
				HTML tags, and whose value for each key is the type of an attribute object for that HTML tag; such an
				object has allowed attribute names as keys and the types they can take as values. for instance, such a
				type could look like this:
			</p>
			<Blank/>
			<CodeBlock file="../files/intrinsic-attributes.ts" language="ts" />
			<p _="=">
				for instance, in dom-types as of version 1.1.5, such a type is the <code>DOMAttributesBy</code> type.
			</p>
			<p _="=">
				(since very few attributes are <em>required</em> on HTML elements – <code>&lt;img/&gt;</code>'s
				<code _="<">src</code> and <code>alt</code> being two examples – you'll mostly see
				<em _="<">optional</em> keys in such a type. in fact, it's recommended to have
				<em _="<">exclusively</em> optional keys, even for attributes it makes no sense to leave out, since
				this guarantees that (wrappers of) HTML elements are always valid Picoparser components.)
			</p>
			<p _="=">
				once you have such a type, the following shibboleth performed in any TypeScript file that's part of
				your project will do the magic:
			</p>
			<Blank/>
			<CodeBlock file="../files/dom-types.ts" language="ts" />
			<p _="=">
				in other words, wrap that special type in <code>Lux.DeclareIntrinsicElements</code>, then
				<code _="<">declare</code> that luxscript's <code>IntrinsicElements</code>
				<code _="<">interface</code> <code>extends</code> that. and lo and behold, your HTML elements and
				their attributes are now properly typed!
			</p>
			<p _="=">
				(in the examples below, I'm using <code>@ts-expect-error</code> pragma comments to annotate where
				TypeScript would report errors. if not for them, the above code would not compile. but if we
				<em _="<">didn't</em> have HTML element typings active, it wouldn't compile as-is either, because then
				the <code>@ts-expect-error</code> would expect an error but get none. I spliced up the code into so
				many lines intentionally to maximize the specificity of <code>@ts-expect-error</code>, which only
				‘catches’ errors on the immediately next line. in these examples, it's not the generated HTML so much
				that matters, rather the placement of these <code>@ts-expect-error</code> pragmas.)
			</p>
			<Blank/>
			<CodeBlock file="../examples/html-types.tsx" language="tsx" showPath />
			<p _="=">
				it also works in non-JSX:
			</p>
			<Blank/>
			<CodeBlock file="../examples/jsxless/html-types.ts" language="ts" showPath />
			<h2>custom elements, custom attributes</h2>
			<p _="=">
				the pair of curly braces after <code>interface ... extends ...</code> is there for a reason: you can
				extend the interface even further with your own additions. this is useful if you want to use custom
				HTML elements in your project, for example.
			</p>
			<p _="=">
				you can also add custom attributes that should be available on <em>all</em> HTML elements provided by
				your typing library, by passing them as the second type parameter to
				<code _="<">Lux.DeclareIntrinsicElements</code>. this is for if you want to use nonstandard attributes
				such as the <code>_</code> attribute of <Cf at="hyperscript">hyperscript</Cf>
				<Cf _="<~" chapterN="14">which you'd need to write as <code>__</code>, remember?</Cf> or the
				<code _="<">hx-*</code> attributes of <Cf at="htmx">htmx</Cf>.
			</p>
			<p _="=">
				here's an example that does both of these:
			</p>
			<Blank/>
			<CodeBlock file="../files/dom-types-extended.ts" language="ts" />
			<p _="=">
				and here are examples of it in action! custom elements in JSX:
			</p>
			<Blank/>
			<CodeBlock file="../examples/custom-elements.tsx" language="tsx" showPath />
			<p _="=">
				custom elements in non-JSX:
			</p>
			<Blank/>
			<CodeBlock file="../examples/jsxless/custom-elements.ts" language="ts" showPath />
			<p _="=">
				custom attributes in JSX:
			</p>
			<Blank/>
			<CodeBlock file="../examples/custom-attributes.tsx" language="tsx" showPath />
			<p _="=">
				and custom attributes in non-JSX:
			</p>
			<Blank/>
			<CodeBlock file="../examples/jsxless/custom-attributes.ts" language="ts" showPath />
		</ChapterLayout>
	);
};

export default Chapter16;
