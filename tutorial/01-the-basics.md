<h1>the basics</h1>
<p>
	luxscript lets you define and string together arbitrary snippets of HTML (called <a href="https://react.dev/learn#components">components</a>, following the nomenclature popularized by React) via ordinary JavaScript functions or <code>async</code> functions. the function's return value is the HTML markup that will be created.
</p>
<p>
	the simplest possible component is a nullary function that returns some JSX. if you're using TypeScript, annotate such a function with the type <code>Lux.Component</code>. you can skip this type annotation if your function takes no arguments and you don't need the function's return type to be checked.
</p>

```tsx
// ../examples/hello.tsx

import Lux from "luxscript";

const Hello: Lux.Component = () => {
	return <samp>Hello World!</samp>;
};

export default Hello;
```
<p>
	components should be pure functions, without side effects. <strong>don't use side effects in components to reduce the entire component tree to compute some property of it</strong>. that would be like calculating the length of an array of <code>MyCustomClass</code> objects by making a global counter and incrementing it in the class's constructor. if you have the need to reduce a component tree, extend <a href="15-the-traverser-class.md">the <code>Traverser</code> class</a> instead.
</p>
<p>
	once you define a component, you can reuse it in other luxscript components. a component defined by a nullary function called <code>Component</code> can be embedded in a JSX expression as <code>&lt;Component/&gt;</code>.
</p>

```tsx
// ../examples/three-hellos.tsx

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
```
```html
<div>
	<samp>Hello World!</samp>
	<samp>Hello World!</samp>
	<samp>Hello World!</samp>
</div>
```
<p>
	(you don't have to <code>export default</code> your components, nor do you have to name them. I do the latter throughout examples in this documentation for two reasons: firstly, because TypeScript has no syntax to <code>export default</code> a value and also type-annotate it at the same time, and secondly, because luxscript reads the <code>name</code> property of function components for some purposes such as error messages. luxscript handles anonymous functions as components just fine, though.)
</p>
<p>
	as a rule of thumb, <strong><a href="https://react.dev/reference/rules/react-calls-components-and-hooks#never-call-component-functions-directly">don't call components – render them</a></strong>: write <code>&lt;Component/&gt;</code>, not <code>Component()</code>. luxscript components are lazy – their functions only get called when the renderer decides it needs to render them – and <em>need</em> to be lazy for its various features to work correctly, such as <a href="https://journal.stuffwithstuff.com/2015/02/01/what-color-is-your-function">the ability to embed async components in sync ones</a>. if you're using TypeScript and have typed your component as <code>Lux.Component</code>, it won't even be possible to call them yourself.
</p>
<p>
	it's <strong>strongly recommended</strong> to give your components names in PascalCase, or at least ones that start with an uppercase letter. this is not a luxscript convention; it's a JSX convention. JSX treats names starting with a lowercase letter as HTML tags (and transpiles them to plain strings), but names starting with an uppercase letter as custom components. you can ignore this convention only if you're <a href="12-using-luxscript-without-jsx.md">not using JSX in your own project</a> and your project isn't a library you expect others to use.
</p>
<p>
	if you're working with JSX, be aware also of the other <a href="https://react.dev/learn#writing-markup-with-jsx">differences between JSX and HTML</a>. JSX is closer to XML than to HTML, so it lacks quirks of HTML parsing such as self-closing elements (in JSX, you must write <code>&lt;img/&gt;</code> with the trailing slash) or implicit start or end tags (in JSX, you must close a <code>&lt;li&gt;</code> before starting another <code>&lt;li&gt;</code>). also, a single JavaScript value may only be exactly one JSX element: if you need multiple (or zero), wrap them in<code>&lt;&gt;</code> and <code>&lt;/&gt;</code> – this is called a <i>JSX fragment</i>.
</p>
<p>
	you can add attributes to your HTML as usual. in the output, they will be sorted nicely (mostly alphabetically, but with some exceptions for a more natural order):
</p>

```tsx
// ../examples/disabled-button.tsx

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
```
```html
<button id="#beautiful-button" disabled type="button">Can't click this</button>
```
<p>
	note that the exact formatting of the source was ignored in the output. this is an inherent consequence of “delegating” the parsing to TypeScript's JSX parser, which <a href="https://stackoverflow.com/questions/32686728/how-to-avoid-jsx-component-from-condensing-when-react-js-rendering-it">throws away such information</a>. but it's also intentional: it allows you to format your code independently of your output, while still allowing you to control your output's formatting. <a href="05-the-underscore-directive.md">more on that later</a>. (also note that luxscript can distinguish between boolean attributes like <code>disabled</code> and value attributes like <code>type</code>: attributes without a value are transpiled in JSX to a property with value <code>true</code>, and luxscript's renderer correctly recognizes that case and writes a boolean attribute in the target HTML.)
</p>
<p>
	luxscript also knows the void elements of HTML:
</p>

```tsx
// ../examples/picture-with-script.tsx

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
```
```html
<picture>
	<source src="./hero.webp" />
	<img src="./hero.png" />
</picture>
<script src="./something.js"></script>
```
<p>
	note that <code>&lt;img&gt;</code> was written with an end tag in the JSX, but was printed as a void element in the HTML. on the flipside, <code>&lt;script&gt;</code> was outputted with an end tag, despite appearing in the JSX as a self-closing tag. this is because JSX doesn't have the concept of void elements (in JSX, like XML, a self-closing tag is equivalent to a start tag immediately followed by the matching end tag). in fact, it's quite idiomatic in JSX to use the self-closing notation for non-void elements as a shorthand for empty elements, so dig in! also, note that if you <em>do</em> attempt to pass children to an HTML void element (like <code>&lt;br&gt;some text&lt;/br&gt;</code>), luxscript will recognize that and report an error.
</p>
