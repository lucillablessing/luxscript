<h1>adding props</h1>
<a href="01-the-basics.md">❮ previous: the basics</a> · <a href="../readme.md">home</a> · <a href="03-passing-children.md">next: passing children ❯</a>
<hr/>
<p>
	you've seen how you can add attributes to HTML elements to include them in the generated HTML. you can also specify attributes on <em>custom components</em> (in this context they're more commonly known as “<a href="https://react.dev/learn/passing-props-to-a-component">props</a>”). much like attributes on HTML custom elements, you can name them pretty much anything you like, although there are a few caveats:
</p>
<ul>
	<li>
		JSX attribute syntax is much stricter than HTML attribute syntax. you can only have attribute names shaped like JavaScript identifiers, plus hyphens (<code>-</code>) and colons (<code>:</code>) in the middle of the name. examples of valid JSX attribute names are <code>myAttribute</code>, <code>my-attribute</code>, <code>lux:attribute</code>, and <code>_attribute</code>.
	</li>
	<li>
		TypeScript <a href="https://www.typescriptlang.org/docs/handbook/jsx.html#attribute-type-checking">doesn't even typecheck attributes whose names aren't JavaScript identifiers</a>, so it's better to avoid using them for TSX projects and stick to JavaScript identifiers only.
	</li>
	<li>
		the names <code>_</code> (a single underscore), <code>$$</code> (two dollar signs), and anything containing a colon (<code>:</code>) are reserved for use by luxscript itself.
	</li>
</ul>
<p>
	you can avoid all these caveats by always naming your props in camelCase, which is the most common convention in React projects.
</p>
<p>
	props can be read on the component definition side in two ways. one way might be more familiar to you if you're coming from React: the first argument to the function you used to define your component is a plain JavaScript object (“associative array”) containing the passed props as its key-value pairs. the other way is more similar to <a href="https://astro.build">Astro</a>: skip the first argument, and read the <em>second</em> argument, which is conventionally called <code>lux</code> and which is an object similar to the <code>Astro</code> global. it contains, among other things, the field <code>props</code>, which holds the props object.
</p>
<p>
	(if this feels very redundant at first, that's because it kinda is. the need for a <code>lux</code> argument comes from needing to pass several more bits of data to components than just their props, as you'll see later; and the reason <code>lux</code> isn't the <em>only</em> argument is because TypeScript expects JSX frameworks to follow a certain fixed React-like API so that it can do its type checking correctly, and part of this API is to provide the props object as the first argument to function components. it's actually quite convenient this way, though! the first argument is very amenable to destructuring, and to skipping with a <code>_</code> binding if you don't need it.)
</p>
<p>
	whichever of these two options you choose, if you're working with TypeScript, you additionally need to declare the props type of your component as the first argument to the <code>Lux.Component</code> type. you can either inline the type or declare it outside your component. in the examples below, I inlined the type in the React-like definition and put it outside in the Astro-like definition.
</p>
<p>
	here's what this all looks like, put together:
</p>

```tsx
// ../examples/progress-bars.tsx

import Lux from "@lux/luxscript";

export const ProgressBarReact: Lux.Component<{
	"progress": "none" | "half" | "done";
}> = ({ progress }) => {
	switch (progress) {
		case "none": {
			return <progress max="100" value="0">0%</progress>;
		}
		case "half": {
			return <progress max="100" value="50">50%</progress>;
		}
		case "done": {
			return <progress max="100" value="100">100%</progress>;
		}
	}
};

namespace ProgressBarAstro {
	export type Props = {
		"progress": "none" | "half" | "done";
	};
}

export const ProgressBarAstro: Lux.Component<ProgressBarAstro.Props> = (_, lux) => {
	const { progress } = lux.props;
	switch (progress) {
		case "none": {
			return <progress max="100" value="0">0%</progress>;
		}
		case "half": {
			return <progress max="100" value="50">50%</progress>;
		}
		case "done": {
			return <progress max="100" value="100">100%</progress>;
		}
	}
};

const Example: Lux.Component = () => {
	return (
		<>
			<ProgressBarReact progress="none" />
			<ProgressBarAstro progress="half" />
			<ProgressBarReact progress="done" />
		</>
	);
};

export default Example;
```
```html
<progress max="100" value="0">0%</progress>
<progress max="100" value="50">50%</progress>
<progress max="100" value="100">100%</progress>
```
<p>
	with custom components, you aren't just limited to strings and <code>true</code> as the possible types of your prop values: you can pass any JavaScript expression by enclosing it in curly braces. in general, curly braces are the way to embed JavaScript expressions anywhere in JSX, whether as a prop or as a child to a non-empty node.
</p>

```tsx
// ../examples/progress-bars-dynamic.tsx

import Lux from "@lux/luxscript";

export const ProgressBarDynamic: Lux.Component<{
	"progress": number;
}> = ({ progress }) => {
	const percentage = 100 * progress;
	return <progress max="100" value={percentage}>{percentage}%</progress>;
};

const Example: Lux.Component = () => {
	return (
		<>
			<ProgressBarDynamic progress={0.25} />
			<ProgressBarDynamic progress={0.50} />
			<ProgressBarDynamic progress={0.75} />
		</>
	);
};

export default Example;
```
```html
<progress max="100" value="25">25%</progress>
<progress max="100" value="50">50%</progress>
<progress max="100" value="75">75%</progress>
```
<p>
	in fact, as you saw in the example just above, even HTML elements aren't limited to only strings and <code>true</code> as attributes! they can actually take any <i>primitive</i>, which luxscript defines as the type <code>undefined | null | boolean | string | number | bigint</code>. of these, <code>undefined</code>, <code>null</code>, and <code>false</code> will be ignored, <code>true</code> will be output as a boolean attribute, and strings, numbers, and bigints (the <i>string-like</i> primitives) will be converted to strings. if HTML elements are found having attributes of any other type, luxscript will error.
</p>
<hr/>
<a href="01-the-basics.md">❮ previous: the basics</a> · <a href="../readme.md">home</a> · <a href="03-passing-children.md">next: passing children ❯</a>
