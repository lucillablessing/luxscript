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
