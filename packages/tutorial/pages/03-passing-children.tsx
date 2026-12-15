import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter03: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="03">
			<p _="=">
				so far, we've only ever defined custom components that are themselves void JSX elements. but we can
				also pass <em>children</em> to custom components, in the same way as we can to HTML elements. this
				allows us to define things like wrappers and page layouts.
			</p>
			<p _="=">
				there are two ways to read children inside the component's definition. the preferred way, and the only
				way used in examples in this guide, is to read the <code>children</code> property of the
				<code _="<">lux</code> object (the second argument), which is an array of the children passed into the
				component.
			</p>
			<p _="=">
				if all you're looking to do is to pass children down, this is all you need to know:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/basic-layout.tsx" first="tsx" then="html" showPath />
			<p _="=">
				(luxscript also provides the type aliases <code>Lux.Layout</code> and <code>Lux.Page</code>, if that's
				your cup of tea! they both mean the same as <code>Lux.Component</code>. also, note the built-in
				<code _="<">Doctype</code> component provided by luxscript itself, used to create
				<code _="<">&lt;!doctype&gt;</code> declarations.
				<Cf _="<" chapter="14">there are a few more of these.</Cf>)
			</p>
			<h2>children types</h2>
			<p _="=">
				there are quite a few distinct types involved when dealing with luxscript nodes. the differences
				between them are outlined in this section.
			</p>
			<p _="=">
				the first relevant type here is <code>Lux.NodeType</code>, which is the type of an
				<em _="<">awaited</em> JSX expression – something like <code>&lt;p/&gt;</code>,
				<code _="<">&lt;&gt;&lt;/&gt;</code>, or <code>&lt;ul&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ul&gt;</code>.
				(the type of JSX expressions <em>themselves</em> is <code>Promise&lt;Lux.NodeType&gt;</code>, though
				you'll rarely need to <code>await</code> them yourself; consumer functions mostly already do so for
				you.)
			</p>
			<p _="=">
				another important type is <code>Lux.Renderable</code>, an internal type from which many of the other
				types in this section are derived, and which broadly represents “stuff that can appear in a JSX
				tree”. it includes primitives (where the string-likes are converted to strings and the others are
				ignored), <code>Lux.NodeType</code>, and functions. any other type will make luxscript error if
				encountered somewhere within a JSX tree.
			</p>
			<p _="=">
				functions are a bit weird here. why functions? they can't be children of HTML elements (luxscript will
				error if you do it – what is it supposed to do with them?), but they <em>are</em> allowed as children
				of <em>custom</em> components, following the <Cf at="renderPattern">render pattern</Cf>.
			</p>
			<p _="=">
				the type of <em>things that can actually be passed as children</em> to a JSX expression is slightly
				wider still, as you maybe caught from the above example: you can pass bare
				<code _="<">Lux.Renderable</code>s, but also <em>arrays</em> of them, or promises that resolve to
				them, or an array of such promises, or a promise of an array, or an array of arrays, etc., etc., and
				they will be automatically recursively flattened and resolved. (in fact, this is why it works to just
				pass down <code>lux.children</code> – it's an array, and those get automatically flattened.)
			</p>
			<p _="=">
				in contrast, the type of <em>things that can be returned from a custom component</em> is
				<code _="<">Lux.Renderable</code> minus <code>undefined</code>, or a promise thereof. the reason for
				excluding <code>undefined</code> (and <code>Promise&lt;undefined&gt;</code>) is to guard against the
				common mistake of defining a curly-brace arrow function and forgetting that it doesn't have implicit
				return. TypeScript will report a type error, and luxscript will trigger a runtime error, in such a
				case. (to <em>actually</em> return nothing, e.g. in specific cases of a switch statement, return
				<code _="<">null</code> instead.)
			</p>
			<p _="=">
				if you want to not just pass the children down, but catch them and do some processing on them, you
				might find utility functions from the <code>Children</code> module useful for your processing. also,
				you might want to restrict the type of possible children: you do so by providing the type
				<code _="<">Lux.Component</code> a <em>second</em> type parameter, which must be a subtype of
				<code _="<">Lux.Renderable</code>. (if you want to specify <em>only</em> the children type, because
				your component takes no props, write <code>&lbrace;&rbrace;</code> or <code>object</code> for the
				first argument – that's its default value.)
			</p>
			<p _="=">
				here's a somewhat contrived example of a component that echoes only its primitive children:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/only-primitives.tsx" first="tsx" then="html" showPath />
			<h2>the render pattern</h2>
			<p _="=">
				as mentioned, functions are allowed in JSX trees so they can be passed to <em>custom</em> components
				as children. this is known as the <Cf at="renderPattern">render pattern</Cf>. such functions will
				probably return <code>Lux.ComponentOut</code>, which is the return type of <code>Lux.Component</code>.
			</p>
			<p _="=">
				here's an example of a simple <code>&lt;Suspend/&gt;</code> component that uses luxscript's lazy
				evaluation of components to delay evaluating a node:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/suspend.tsx" first="tsx" then="html" showPath />
			<p _="=">
				(the reason this works is that function components are only called when they need to be rendered. as a
				rule of thumb, you can think of <code>&lt;Component/&gt;</code> as basically a lazy-evaluated version
				of <code _="<">Component()</code>. in practice, this means function components are usually called
				<em _="<">from the outside in</em>, rather than from the inside out as you might expect from function
				calls in an eager-evaluated language like JavaScript. when <code>&lt;Example/&gt;</code> from the
				above example renders, its subtree is transformed into
				<code _="~<">
					<>&lt;ul&gt;&lt;li&gt;...&lt;/li&gt;</>
					<>&lt;Suspend&gt;...&lt;/Suspend&gt;</>
					<>&lt;li&gt;...&lt;/li&gt;&lt;/ul&gt;</>
				</code>,
				with the contents of the two <code>&lt;li&gt;</code> evaluated to completion, since they appear
				verbatim in the definition of <code>&lt;Example/&gt;</code>. the function which is the child of
				<code _="<">&lt;Suspend/&gt;</code> is defined, but not yet run. <em>only then</em> does the renderer
				‘expand’ <code>&lt;Suspend/&gt;</code>, and so it is transformed into its children called with no
				arguments.)
			</p>
			<h2>the cursed way: do not do this</h2>
			<p _="=">
				an alternative way to access children, provided for compatibility with TypeScript's assumptions about
				JSX frameworks, but <strong>disrecommended</strong> (for reasons given below) if you want to do
				anything with it other than pass it down, is to read the special <code>$$</code> prop from the
				React-style first argument. this is the equivalent of React's
				<Cf _="<~" at="reactChildren"><code>children</code> prop</Cf>. (the reason this extra prop is called
				<code _="<">$$</code>, rather than something more normal like <code>children</code>, is to avoid
				reserving normal-looking prop names for special luxscript things – and the reason for
				<code _="<">$$</code> in particular is because in <Cf chapter="12">JSX-less mode</Cf>, the element
				factory is usually called <code>$</code>, so <code>$$</code> means something like
				“<Cf _="~" at="reduplication">the inner <code>$</code>s go here</Cf>”.)
			</p>
			<p _="=">
				this extra prop is “injected” into the React-style props object (but not the Astro-style props object)
				by luxscript itself, and doesn't correspond to any prop actually passed by you to your component. (to
				help you with building “wrapper” components that mostly just pass down their props and children,
				luxscript will silently refuse to render an <em>attribute</em> called <code>$$</code> on a bare HTML
				element.)
			</p>
			<p _="=">
				the reason this approach is disrecommended is because the type of <code>$$</code> as inferred by
				TypeScript is inaccurate. it's <em>sound</em>, granted, but far wider than it needs to be.
				specifically, the type that TypeScript infers, due to its assumptions about the transparency of JSX
				frameworks, is the type of “real” children to a JSX expression – nested arrays, nested promises, and
				all that jazz – whereas the <em>runtime</em> type is the same as that of <code>lux.children</code>:
				<code _="<">C[]</code>, where <code>C</code> is the second type parameter of your component. (in fact,
				<code _="<">$$</code> and <code>lux.children</code> are referentially equal.)
			</p>
			<p _="=">
				if you <em>really</em> want to use <code>$$</code> over <code>lux.children</code>, you're using
				TypeScript, you want to avoid type assertions, and you need to do more with the children than just
				pass them down, you need to feed it to <code>Children.toAwaitedArray</code>, <code>await</code> the
				result of that, and mark your component as <code>async</code>. that's quite a bit of ceremony. just
				use <code>lux.children</code>.
			</p>
			<h2>generic components</h2>
			<p _="=">
				one more thing: if you need to declare a component that's <em>generic</em> in either the props
				parameter or the children parameter of <code>Lux.Component</code> (or both!), it must be declared as
				an “inline” generic-function type –
				<Cf _="<~" at="noUniversalTypes">
					TypeScript doesn't have a
					<code _="<>">forall&lt;T extends Restriction&gt; Arbitrary&lt;T&gt;</code>
					syntax or anything like that
				</Cf>;
				the only universal-quantifier types it supports are literal function types.
			</p>
			<p _="=">
				in such a case, you can't declare your component as <code>Lux.Component</code>. instead, you have to
				inline the function type. for this, luxscript provides the types
				<code _="<">Lux.ComponentIn&lt;P, C&gt;</code> and <code>Lux.ComponentOut</code>, respectively the
				tuple of inputs and the return value of a <code>Lux.Component&lt;P, C&gt;</code>.
			</p>
			<p _="=">
				here's an example of a component that requires such a type declaration, a simplified version of
				<Cf _="<~" chapter="14">luxscript's own <code>&lt;Each/&gt;</code> component</Cf>:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/simple-each.tsx" first="tsx" then="html" showPath />
			<p _="=">
				luckily, components that truly need to be generic are very rare. but if you ever find yourself in the
				situation to define one, now you know how.
			</p>
		</ChapterLayout>
	);
};

export default Chapter03;
