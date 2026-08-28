# passing children

so far, we've only ever defined custom components that are themselves void JSX elements. but we can also pass *children* to custom components, in the same way as we can to HTML elements. this allows us to define things like wrappers and page layouts.

there are two ways to read children inside the component's definition. the preferred way, and the only way used in examples in this guide, is to read the `children` property of the `lux` object (the second argument), which is an array of the children passed into the component.

if all you're looking to do is to pass children down, this is all you need to know:

```tsx
// tsc/components/basic-layout.tsx

import Lux, { Doctype } from "luxscript";

const BasicLayout: Lux.Component = (_, lux) => {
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

export const Example: Lux.Component = () => {
	return <BasicLayout>Hello World!</BasicLayout>;
};

export default BasicLayout;
```
```html
<!-- generated/basic-layout.html -->

<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8" />
	</head>
	<body>Hello World!</body>
</html>
```

(luxscript also provides the type aliases `Lux.Layout` and `Lux.Page`, if that's your cup of tea! they both mean the same as `Lux.Component`. also, note the built-in `Doctype` component provided by luxscript itself, used to create `<!doctype>` declarations. [there are a few more of these.](./14-builtin-components.md))


## children types

there are quite a few distinct types involved when dealing with luxscript nodes. the differences are outlined in this section.

the first relevant type here is `Lux.NodeType`, which is the type of an *awaited* JSX expression – something like `<p/>`, `<></>`, or `<ul><li>item</li></ul>`. (the type of JSX expressions *themselves* is `Promise<Lux.NodeType>`, though you'll rarely need to `await` them yourself; consumer functions mostly already do so for you.)

another important type is `Lux.Renderable`, the internal supertype of possible children for a JSX node. it includes primitives (where the string-likes are converted to strings and the others are ignored), `Lux.NodeType`, and functions. any other type will make luxscript error.

functions are a bit weird here. they can't be children of HTML elements (luxscript will error if you do it – what is it supposed to do with them?), but they're allowed so they can be passed as children to *custom* components, following the [render pattern](#the-render-pattern).

the type of *things that can actually be passed as children* to a JSX expression is slightly wider still, as you maybe caught from the above example if you're keen-eyed: you can pass bare `Lux.Renderable`s, but also *arrays* of them, or promises that resolve to them, or an array of such promises, or a promise of an array, or an array of arrays, etc., etc. and they will be automatically recursively flattened and resolved. (in fact, this is why it works to just pass down `lux.children` – it's an array, and those get automatically flattened.)

in contrast, the type of *things that can be returned from a custom component* is `Lux.Renderable` minus `undefined`, or a promise thereof. the reason for excluding `undefined` (and `Promise<undefined>`) is to guard against the common mistake of defining a curly-brace arrow function and forgetting that it doesn't have implicit return. TypeScript will report a type error, and luxscript will raise a runtime error, in such a case. (to *actually* return nothing, e.g. in specific cases of a switch statement, return `null` instead.)

if you want to not just pass the children down, but catch them and do some processing on them, you might find utility functions from the `Children` module useful for your processing. also, you might want to restrict the type of possible children: you do so by providing the type `Lux.Component` a second type parameter, which must be a subtype of `Lux.Renderable`. (if you want to specify *only* that one, because your component takes no props, write `{}` for the first argument – that's its default value.)

here's a somewhat contrived example of a component that echoes only its primitive children:

```tsx
// tsc/components/only-primitives.tsx

import Lux, { Children } from "luxscript";

const OnlyPrimitives: Lux.Component = (_, lux) => {
	const filteredChildren = lux.children.filter(Children.isPrimitive);
	return <>{filteredChildren}</>;
};

export const Example: Lux.Component = () => {
	return (
		<OnlyPrimitives>
			I will be included
			<div>I'm in a node, so I won't</div>
			{0xC0FFEE}
		</OnlyPrimitives>
	);
};

export default OnlyPrimitives;
```
```html
<!-- generated/only-primitives.html -->

I will be included
12648430
```


## the render pattern

as mentioned, functions are allowed in JSX trees so they can be passed to custom components as children. this is known as the [render pattern](https://www.patterns.dev/react/render-props-pattern/#the-children-as-a-function-variant). such functions will probably return `Lux.ComponentOut`, which is the return type of `Lux.Component`.

here's an example of a simple `<Suspend/>` component that uses luxscript's lazy evaluation of components to delay evaluating a node:

```tsx
// tsc/components/suspend.tsx

import Lux from "luxscript";

const Suspend: Lux.Component<{}, () => Lux.ComponentOut> = (_, lux) => {
	return (
		<>
			{lux.children.map(template => template())}
		</>
	);
};

export const Example: Lux.Component = () => {
	let i = 0;
	return (
		<ul>
			<li>One is {++i}</li>
			<Suspend>
				{() => <li>Three is {++i}</li>}
			</Suspend>
			<li>Two is {++i}</li>
		</ul>
	);
};

export default Suspend;
```
```html
<!-- generated/suspend.html -->

<ul>
	<li>One is 1</li>
	<li>Three is 3</li>
	<li>Two is 2</li>
</ul>
```

(the reason this works is that function components are only called when they need to be rendered. when `<Example/>` renders, its subtree is transformed into `<ul><li>...</li><Suspend>...</Suspend><li>...</li></ul>`, with the contents of the two `<li>`s evaluated to completion. the function which is the child of `<Suspend/>` is defined, but not yet run. *only then* does the renderer ‘expand’ `<Suspend/>`, and so it is transformed into its children called with no arguments.)


## the cursed way: do not do this

an alternative way to access children, provided for compatibility with TypeScript's assumptions about JSX frameworks, but **disrecommended** (for reasons given below) if you want to do anything with it other than pass it down, is to read the special `$$` prop from the React-style first argument. this is the equivalent of React's [`children` prop](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children). (the reason this extra prop is called `$$` rather than something like `children` is to avoid reserving normal-looking prop names for special luxscript things – and the reason for `$$` in particular is because in [JSX-less mode](./12-using-luxscript-without-jsx.md), the element factory is usually called `$`, so `$$` means something like “the inner `$`s go here”.)

this extra prop is “injected” into the React-style props object by luxscript itself, and doesn't correspond to any prop actually passed by you to your component. (to help you with building components that mostly just pass down their props and children, luxscript will silently refuse to render an attribute called `$$` on a bare HTML element.)

the reason this approach is disrecommended is because the type of `$$` is inaccurate. it's *sound*, granted, but far wider than it needs to be. the *runtime* type is the same as `lux.children` (`C[]`, where `C` is the second type parameter of your component – in fact `$$` and `lux.children` are referentially equal), but the type reported by TypeScript, due to its assumptions about the transparency of a JSX framework, is the full type of possible “real” children to a JSX expression – nested arrays, nested promises, and all that jazz.

if you *really* want to use `$$` over `lux.children` (and you don't want to just pass it down), and you're using TypeScript and want to avoid type assertions, you need to feed it to `Children.toAwaitedArray`, `await` the result of that, and mark your component as `async`:

```tsx
// tsc/components/only-primitives-cursed.tsx

import Lux, { Children } from "luxscript";

const OnlyPrimitivesCursed: Lux.Component = async ({ $$ }) => {
	const children = await Children.toAwaitedArray($$);
	const filteredChildren = children.filter(Children.isPrimitive);
	return <>{filteredChildren}</>;
};

export const Example: Lux.Component = () => {
	return (
		<OnlyPrimitivesCursed>
			I will be included
			<div>I'm in a node, so I won't</div>
			{0xC0FFEE}
		</OnlyPrimitivesCursed>
	);
};

export default OnlyPrimitivesCursed;
```
```html
<!-- generated/only-primitives-cursed.html -->

I will be included
12648430
```

that's quite a bit of ceremony. just use `lux.children`.


## generic components

one more thing: if you need to declare a component that's *generic* in either the props parameter or the children parameter of `Lux.Component`, it must be declared as an “inline” generic function type – TypeScript doesn't have a `forall<T extends Restriction> Arbitrary<T>` syntax or anything like that; the only universal-quantifier types it supports are literal function types.

in such a case, you can't declare your component as `Lux.Component`. instead, you have to inline the function type. for this, luxscript provides the types `Lux.ComponentIn` and `Lux.ComponentOut`, respectively the tuple of inputs and the return value of a `Lux.Component`.

here's an example of a component that requires such a type declaration, a simplified version of [luxscript's own `<Each/>` component](./14-builtin-components.md):

```tsx
// tsc/components/simple-each.tsx

import Lux from "luxscript";

namespace SimpleEach {
	export type Props<T> = {
		in: T[];
	};
	export type Children<T> = (child: T) => Lux.ComponentOut;
}

const SimpleEach: <T>(
	...inputs: Lux.ComponentIn<SimpleEach.Props<T>, SimpleEach.Children<T>>
) => Lux.ComponentOut = ({ in: them }, lux) => {
	return (
		<>
			{lux.children.map(template => them.map(template))}
		</>
	);
};

export const Example: Lux.Component = () => {
	return (
		<>
			<h2>First five primes</h2>
			<ul>
				<SimpleEach in={[2, 3, 5, 7, 11]}>{it => (
					<li>{it}</li>
				)}</SimpleEach>
			</ul>
		</>
	);
};

export default SimpleEach;
```
```html
<!-- generated/simple-each.html -->

<h2>First five primes</h2>
<ul>
	<li>2</li>
	<li>3</li>
	<li>5</li>
	<li>7</li>
	<li>11</li>
</ul>
```

luckily, components that truly need to be generic are very rare. but if you ever find yourself in the situation to define one, now you know how.
