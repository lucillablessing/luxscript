<h1>passing children</h1>
<a href="02-adding-props.md">❮ previous: adding props</a> · <a href="../readme.md">home</a> · <a href="04-directives.md">next: directives ❯</a>
<hr/>
<p>
	so far, we've only ever defined custom components that are themselves void JSX elements. but we can also pass <em>children</em> to custom components, in the same way as we can to HTML elements. this allows us to define things like wrappers and page layouts.
</p>
<p>
	there are two ways to read children inside the component's definition. the preferred way, and the only way used in examples in this guide, is to read the <code>children</code> property of the <code>lux</code> object (the second argument), which is an array of the children passed into the component.
</p>
<p>
	if all you're looking to do is to pass children down, this is all you need to know:
</p>

```tsx
// ../examples/basic-layout.tsx

import Lux, { Doctype } from "@lux/luxscript";

export const BasicLayout: Lux.Component = (_, lux) => {
	return (
		<>
			<Doctype/>
			<html>
				<head>
					<meta charset="utf-8" />
				</head>
				<body>
					{lux.children}
				</body>
			</html>
		</>
	);
};

const Example: Lux.Component = () => {
	return <BasicLayout>Hello World!</BasicLayout>;
};

export default Example;
```
```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8" />
	</head>
	<body>Hello World!</body>
</html>
```
<p>
	(luxscript also provides the type aliases <code>Lux.Layout</code> and <code>Lux.Page</code>, if that's your cup of tea! they both mean the same as <code>Lux.Component</code>. also, note the built-in <code>Doctype</code> component provided by luxscript itself, used to create <code>&lt;!doctype&gt;</code> declarations. <a href="14-builtin-components.md">there are a few more of these.</a>)
</p>
<h2>children types</h2>
<p>
	there are quite a few distinct types involved when dealing with luxscript nodes. the differences between them are outlined in this section.
</p>
<p>
	the first relevant type here is <code>Lux.NodeType</code>, which is the type of an <em>awaited</em> JSX expression – something like <code>&lt;p/&gt;</code>, <code>&lt;&gt;&lt;/&gt;</code>, or <code>&lt;ul&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ul&gt;</code>. (the type of JSX expressions <em>themselves</em> is <code>Promise&lt;Lux.NodeType&gt;</code>, though you'll rarely need to <code>await</code> them yourself; consumer functions mostly already do so for you.)
</p>
<p>
	another important type is <code>Lux.Renderable</code>, an internal type from which many of the other types in this section are derived, and which broadly represents “stuff that can appear in a JSX tree”. it includes primitives (where the string-likes are converted to strings and the others are ignored), <code>Lux.NodeType</code>, and functions. any other type will make luxscript error if encountered somewhere within a JSX tree.
</p>
<p>
	functions are a bit weird here. why functions? they can't be children of HTML elements (luxscript will error if you do it – what is it supposed to do with them?), but they <em>are</em> allowed as children of <em>custom</em> components, following the <a href="https://www.patterns.dev/react/render-props-pattern/#the-children-as-a-function-variant">render pattern</a>.
</p>
<p>
	the type of <em>things that can actually be passed as children</em> to a JSX expression is slightly wider still, as you maybe caught from the above example: you can pass bare <code>Lux.Renderable</code>s, but also <em>arrays</em> of them, or promises that resolve to them, or an array of such promises, or a promise of an array, or an array of arrays, etc., etc., and they will be automatically recursively flattened and resolved. (in fact, this is why it works to just pass down <code>lux.children</code> – it's an array, and those get automatically flattened.)
</p>
<p>
	in contrast, the type of <em>things that can be returned from a custom component</em> is <code>Lux.Renderable</code> minus <code>undefined</code>, or a promise thereof. the reason for excluding <code>undefined</code> (and <code>Promise&lt;undefined&gt;</code>) is to guard against the common mistake of defining a curly-brace arrow function and forgetting that it doesn't have implicit return. TypeScript will report a type error, and luxscript will trigger a runtime error, in such a case. (to <em>actually</em> return nothing, e.g. in specific cases of a switch statement, return <code>null</code> instead.)
</p>
<p>
	if you want to not just pass the children down, but catch them and do some processing on them, you might find utility functions from the <code>Children</code> module useful for your processing. also, you might want to restrict the type of possible children: you do so by providing the type <code>Lux.Component</code> a <em>second</em> type parameter, which must be a subtype of <code>Lux.Renderable</code>. (if you want to specify <em>only</em> the children type, because your component takes no props, write <code>&lbrace;&rbrace;</code> or <code>object</code> for the first argument – that's its default value.)
</p>
<p>
	here's a somewhat contrived example of a component that echoes only its primitive children:
</p>

```tsx
// ../examples/only-primitives.tsx

import Lux, { Children } from "@lux/luxscript";

export const OnlyPrimitives: Lux.Component = (_, lux) => {
	const children = lux.children;
	const filteredChildren = children.filter(Children.isPrimitive);
	return <>{filteredChildren}</>;
};

const Example: Lux.Component = () => {
	return (
		<OnlyPrimitives>
			I will be included
			<div>I'm in a node, so I won't</div>
			{0xC0FFEE}
		</OnlyPrimitives>
	);
};

export default Example;
```
```html
I will be included
12648430
```
<h2>the render pattern</h2>
<p>
	as mentioned, functions are allowed in JSX trees so they can be passed to <em>custom</em> components as children. this is known as the <a href="https://www.patterns.dev/react/render-props-pattern/#the-children-as-a-function-variant">render pattern</a>. such functions will probably return <code>Lux.ComponentOut</code>, which is the return type of <code>Lux.Component</code>.
</p>
<p>
	here's an example of a simple <code>&lt;Suspend/&gt;</code> component that uses luxscript's lazy evaluation of components to delay evaluating a node:
</p>

```tsx
// ../examples/suspend.tsx

import Lux from "@lux/luxscript";

export const Suspend: Lux.Component<{}, () => Lux.ComponentOut> = (_, lux) => {
	const children = lux.children;
	return (
		<>
			{children.map(template => template())}
		</>
	);
};

const Example: Lux.Component = () => {
	let i = 0;
	return (
		<ol>
			<li>One is {++i}</li>
			<Suspend>
				{() => <li>Three is {++i}</li>}
			</Suspend>
			<li>Two is {++i}</li>
		</ol>
	);
};

export default Example;
```
```html
<ol>
	<li>One is 1</li>
	<li>Three is 3</li>
	<li>Two is 2</li>
</ol>
```
<p>
	(the reason this works is that function components are only called when they need to be rendered. as a rule of thumb, you can think of <code>&lt;Component/&gt;</code> as basically a lazy-evaluated version of  <code>Component()</code>. in practice, this means function components are usually called <em>from the outside in</em>, rather than from the inside out as you might expect from function calls in an eager-evaluated language like JavaScript. when <code>&lt;Example/&gt;</code> from the above example renders, its subtree is transformed into <code>&lt;ul&gt;&lt;li&gt;...&lt;/li&gt;&lt;Suspend&gt;...&lt;/Suspend&gt;&lt;li&gt;...&lt;/li&gt;&lt;/ul&gt;</code>, with the contents of the two <code>&lt;li&gt;</code> evaluated to completion, since they appear verbatim in the definition of <code>&lt;Example/&gt;</code>. the function which is the child of <code>&lt;Suspend/&gt;</code> is defined, but not yet run. <em>only then</em> does the renderer ‘expand’ <code>&lt;Suspend/&gt;</code>, and so it is transformed into its children called with no arguments.)
</p>
<h2>the cursed way: do not do this</h2>
<p>
	an alternative way to access children, provided for compatibility with TypeScript's assumptions about JSX frameworks, but <strong>disrecommended</strong> (for reasons given below) if you want to do anything with it other than pass it down, is to read the special <code>$$</code> prop from the React-style first argument. this is the equivalent of React's <a href="https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children"><code>children</code> prop</a>. (the reason this extra prop is called <code>$$</code>, rather than something more normal like <code>children</code>, is to avoid reserving normal-looking prop names for special luxscript things – and the reason for <code>$$</code> in particular is because in <a href="12-using-luxscript-without-jsx.md">JSX-less mode</a>, the element factory is usually called <code>$</code>, so <code>$$</code> means something like “<a href="https://en.wikipedia.org/wiki/Reduplication">the inner <code>$</code>s go here</a>”.)
</p>
<p>
	this extra prop is “injected” into the React-style props object (but not the Astro-style props object) by luxscript itself, and doesn't correspond to any prop actually passed by you to your component. (to help you with building “wrapper” components that mostly just pass down their props and children, luxscript will silently refuse to render an <em>attribute</em> called <code>$$</code> on a bare HTML element.)
</p>
<p>
	the reason this approach is disrecommended is because the type of <code>$$</code> as inferred by TypeScript is inaccurate. it's <em>sound</em>, granted, but far wider than it needs to be. specifically, the type that TypeScript infers, due to its assumptions about the transparency of JSX frameworks, is the type of “real” children to a JSX expression – nested arrays, nested promises, and all that jazz – whereas the <em>runtime</em> type is the same as that of <code>lux.children</code>: <code>C[]</code>, where <code>C</code> is the second type parameter of your component. (in fact, <code>$$</code> and <code>lux.children</code> are referentially equal.)
</p>
<p>
	if you <em>really</em> want to use <code>$$</code> over <code>lux.children</code>, you're using TypeScript, you want to avoid type assertions, and you need to do more with the children than just pass them down, you need to feed it to <code>Children.toAwaitedArray</code>, <code>await</code> the result of that, and mark your component as <code>async</code>. that's quite a bit of ceremony. just use <code>lux.children</code>.
</p>
<h2>generic components</h2>
<p>
	one more thing: if you need to declare a component that's <em>generic</em> in either the props parameter or the children parameter of <code>Lux.Component</code> (or both!), it must be declared as an “inline” generic-function type – <a href="https://github.com/microsoft/TypeScript/issues/17574">TypeScript doesn't have a <code>forall&lt;T extends Restriction&gt; Arbitrary&lt;T&gt;</code> syntax or anything like that</a>; the only universal-quantifier types it supports are literal function types.
</p>
<p>
	in such a case, you can't declare your component as <code>Lux.Component</code>. instead, you have to inline the function type. for this, luxscript provides the types <code>Lux.ComponentIn&lt;P, C&gt;</code> and <code>Lux.ComponentOut</code>, respectively the tuple of inputs and the return value of a <code>Lux.Component&lt;P, C&gt;</code>.
</p>
<p>
	here's an example of a component that requires such a type declaration, a simplified version of <a href="14-builtin-components.md">luxscript's own <code>&lt;Each/&gt;</code> component</a>:
</p>

```tsx
// ../examples/simple-each.tsx

import Lux from "@lux/luxscript";

namespace SimpleEach {
	export type Props<T> = {
		"in": T[];
	};
	export type Children<T> = (child: T) => Lux.ComponentOut;
}

export const SimpleEach: <T>(
	...inputs: Lux.ComponentIn<SimpleEach.Props<T>, SimpleEach.Children<T>>
) => Lux.ComponentOut = ({ "in": them }, lux) => {
	const children       = lux.children;
	const mappedChildren = children.map(template => them.map(template));
	return (
		<>{mappedChildren}</>
	);
};

const Example: Lux.Component = () => {
	return (
		<>
			<h2>First five primes</h2>
			<ol>
				<SimpleEach in={[2, 3, 5, 7, 11]}>{it => (
					<li>{it}</li>
				)}</SimpleEach>
			</ol>
		</>
	);
};

export default Example;
```
```html
<h2>First five primes</h2>
<ol>
	<li>2</li>
	<li>3</li>
	<li>5</li>
	<li>7</li>
	<li>11</li>
</ol>
```
<p>
	luckily, components that truly need to be generic are very rare. but if you ever find yourself in the situation to define one, now you know how.
</p>
<hr/>
<a href="02-adding-props.md">❮ previous: adding props</a> · <a href="../readme.md">home</a> · <a href="04-directives.md">next: directives ❯</a>
