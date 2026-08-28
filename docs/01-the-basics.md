# the basics

luxscript lets you define and string together arbitrary snippets of HTML (called [components](https://react.dev/learn#components), following the nomenclature popularized by React) via ordinary JavaScript functions or `async` functions. the function's return value is the HTML markup that will be created.

the simplest possible component is a nullary function that returns some JSX. if you're using TypeScript, annotate such a function with the type `Lux.Component`. you can skip this type annotation if your function takes no arguments and you don't need the function's return type to be checked.

```tsx
// tsc/components/hello.tsx

import Lux from "luxscript";

const Hello: Lux.Component = () => {
	return <samp>Hello World!</samp>;
};

export default Hello;
export { Hello as Example };
```

components should be pure functions, without side effects. **don't use side effects in components to reduce the entire component tree to compute some property of it**. that would be calculating the length of an array of `MyCustomClass` objects by making a global counter and incrementing it in the class's constructor. if you have the need to reduce a component tree, extend [the `Traverser` class](./15-the-traverser-class.md) instead.

once you define a component, you can reuse it in other luxscript components. a component defined by a nullary function called `Component` is embedded in another JSX expression as `<Component/>`.

```tsx
// tsc/components/three-hellos.tsx

import Lux   from "luxscript";
import Hello from "./hello.tsx";

const ThreeHellos: Lux.Component = () => {
	return (
		<div>
			<Hello/>
			<Hello/>
			<Hello/>
		</div>
	);
};

export default ThreeHellos;
export { ThreeHellos as Example };
```
```html
<!-- generated/three-hellos.html -->

<div>
	<samp>Hello World!</samp>
	<samp>Hello World!</samp>
	<samp>Hello World!</samp>
</div>
```

(you don't have to `export default` your components, nor do you have to name them. I do the latter throughout examples in this documentation for two reasons: firstly, because TypeScript has no syntax to `export default` a value and also type-annotate it at the same time, and secondly, because luxscript reads the `name` property of function components for some purposes such as error messages. luxscript handles anonymous functions as components just fine, though.)

as a rule of thumb, [**don't call components – render them**](https://react.dev/reference/rules/react-calls-components-and-hooks#never-call-component-functions-directly): write `<Component/>`, not `Component()`. luxscript components are lazy – their functions only get called when the renderer needs to render them – and *need* to be lazy for its various features to work correctly, such as [the ability to embed async components in sync ones](https://journal.stuffwithstuff.com/2015/02/01/what-color-is-your-function/). if you're using TypeScript and have typed your component as `Lux.Component`, it won't even be possible to call them.

it's **strongly recommended** to give your components names in PascalCase, or at least ones that start with an uppercase letter. this is not a luxscript convention; it's a JSX convention. JSX treats names starting with a lowercase letter as HTML tags (and transpiles them to plain strings), but names starting with an uppercase letter as custom components. you can ignore this convention only if you're [not using JSX in your own project](./12-using-luxscript-without-jsx.md) and your project isn't a library you expect others to use.

if you're working with JSX, be aware also of the other [differences between JSX and HTML](https://react.dev/learn#writing-markup-with-jsx). JSX is closer to XML than to HTML, so it lacks quirks of HTML parsing such as self-closing elements (in JSX, you must write `<img/>` with the trailing slash) or implicit start or end tags (in JSX, you must close a `<li>` before starting another `<li>`). also, a single JavaScript value may only be exactly one JSX element: if you need multiple (or zero), wrap them in `<>` and `</>` – this is called a *JSX fragment*.

you can add attributes to your HTML as usual. in the output, they will be sorted nicely (mostly alphabetically, but with some exceptions for a more natural order):

```tsx
// tsc/components/disabled-button.tsx

import Lux from "luxscript";

const DisabledButton: Lux.Component = () => {
	return (
		<button
			type="button"
			id="#beautiful-button"
			disabled
		>
			Can't click this
		</button>
	);
};

export default DisabledButton;
export { DisabledButton as Example };
```
```html
<!-- generated/disabled-button.html -->

<button id="#beautiful-button" disabled type="button">Can't click this</button>
```

note that the exact formatting of the source was ignored in the output. this is an inherent consequences of “delegating” the parsing to TypeScript's JSX parser, which [throws away such information](https://stackoverflow.com/questions/32686728/how-to-avoid-jsx-component-from-condensing-when-react-js-rendering-it). but it's also intentional: it allows you to format your code independently of your output, while still allowing you to control your output's formatting. [more on that later](./05-the-underscore-directive.md). (also note that luxscript can distinguish between boolean attributes like `disabled` and value attributes like `type`: attributes without a value are transpiled in JSX to a property with value `true`, and luxscript's renderer correctly recognizes that case and writes a boolean attribute in the target HTML.)

luxscript also knows the void elements of HTML:

```tsx
// tsc/components/picture-with-script.tsx

import Lux from "luxscript";

const Picture: Lux.Component = () => {
	return (
		<>
			<picture>
				<source src="./hero.webp" />
				<img src="./hero.png"></img>
			</picture>
			<script src="./something.js" />
		</>
	);
};

export default Picture;
export { Picture as Example };
```
```html
<!-- generated/picture-with-script.html -->

<picture>
	<source src="./hero.webp" />
	<img src="./hero.png" />
</picture>
<script src="./something.js"></script>
```

note that `<img>` was written with an end tag in the JSX, but was printed as a void element in the HTML. on the flipside, `<script>` was outputted with an end tag, despite appearing in the JSX as a self-closing tag. this is because JSX doesn't have the concept of void elements (in JSX, like XML, a self-closing tag is equivalent to a start tag immediately followed by the matching end tag). in fact, it's quite idiomatic in JSX to use the self-closing notation for non-void elements as a shorthand for empty elements, so dig in! also note that if you *do* attempt to pass children to an HTML void element (like `<br>some text</br>`), luxscript will recognize that and report an error.
