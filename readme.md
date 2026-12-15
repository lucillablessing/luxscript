<h1>luxscript</h1>
<img alt="LuX, the minimal SSG" src="./lux.svg" />
<h2>introduction</h2>
<p>
	<b>luxscript</b> is a minimal static site generator.
</p>
<p>
	it doesn't parse Markdown or any templating language, doesn't walk your site directory with a glob, doesn't optimize your images, and doesn't add predefined bloat to your HTML. it simply defines components, layouts, and pages as plain JavaScript functions, and seamlessly integrates with <a href="https://jasonformat.com/wtf-is-jsx">JSX</a>, <a href="https://www.typescriptlang.org">TypeScript</a>, and <a href="https://www.typescriptlang.org/docs/handbook/jsx.html">even both at once</a>.
</p>
<h2>quick start</h2>
<p>
	below is a guide to quickly get started with luxscript in a new project. this guide assumes you'll be using JSX and TypeScript, and additionally assumes you have <a href="https://www.npmjs.com">npm</a> and <a href="https://nodejs.org">Node.js</a> installed.
</p>
<p>
	to start, add luxscript as a dev dependency: <code>npx jsr add --save-dev @lux/luxscript</code>. then, set up TypeScript with a <code>tsconfig.json</code> that includes at least the following:
</p>

```json
{
	"compilerOptions": {
		"jsx": "react",
		"jsxFactory": "Lux.createElement",
		"jsxFragmentFactory": "Lux.Fragment"
	}
}
```
<p>
	then, you can start writing luxscript components! here's an example:
</p>

```tsx
// ../examples/hello.tsx

import Lux from "@lux/luxscript";

const Hello: Lux.Component = () => {
	return <samp>Hello World!</samp>;
};

export default Hello;
```
<p>
	to run luxscript in your project, we'll be using Node.js. since we're working with TypeScript, add the Node.js typings to your project by running <code>npm install --save-dev @types/node</code> and register them in your <code>tsconfig.json</code>, since they don't come with TypeScript built-in:
</p>

```json
{
	"compilerOptions": {
		"types": ["node"]
	}
}
```
<p>
	now we're ready to run luxscript! add a build script like the below, anywhere in your project:
</p>

```ts
// ../examples/build/my-build-script.ts

import files        from "node:fs/promises";
import path         from "node:path";
import { Renderer } from "@lux/luxscript";
import Hello        from "../hello.tsx";

await Renderer.runSite(
	{ "hello": Hello },
	{ /* render settings */ },
	(name, contents) => files.writeFile(
		path.resolve(import.meta.dirname, "..", `${name}.html`),
		contents,
	),
);
```
<p>
	compile your project with <code>tsc</code> and run the script with <code>node path/to/your/script.js</code>. it should write a file with the following contents:
</p>

```html
<samp>Hello World!</samp>
```
<p>
	if this worked for you, yay! you have working luxscript!
</p>
<p>
	for more details and other possible setups, see the <a href="tutorial/17-recipes.md">recipes</a> section.
</p>
<h2>contents</h2>
<ol start="0">
	<li><a href="tutorial/00-why.md">why?</a></li>
	<li><a href="tutorial/01-the-basics.md">the basics</a></li>
	<li><a href="tutorial/02-adding-props.md">adding props</a></li>
	<li><a href="tutorial/03-passing-children.md">passing children</a></li>
	<li><a href="tutorial/04-directives.md">directives</a></li>
	<li><a href="tutorial/05-the-underscore-directive.md">the <code>_</code> directive</a></li>
	<li><a href="tutorial/06-the-colon-directives.md">the colon directives</a></li>
	<li><a href="tutorial/07-context.md">context</a></li>
	<li><a href="tutorial/08-picoparser.md">Picoparser</a></li>
	<li><a href="tutorial/09-injecting-raw-html.md">injecting raw HTML</a></li>
	<li><a href="tutorial/10-render-functions.md">render functions</a></li>
	<li><a href="tutorial/11-renderer-settings.md">renderer settings</a></li>
	<li><a href="tutorial/12-using-luxscript-without-jsx.md">using luxscript without JSX</a></li>
	<li><a href="tutorial/13-using-luxscript-without-typescript.md">using luxscript without TypeScript</a></li>
	<li><a href="tutorial/14-builtin-components.md">built-in components</a></li>
	<li><a href="tutorial/15-the-traverser-class.md">the <code>Traverser</code> class</a></li>
	<li><a href="tutorial/16-adding-html-element-typings.md">adding HTML element typings</a></li>
	<li><a href="tutorial/17-recipes.md">recipes</a></li>
	<li><a href="tutorial/18-odds-and-ends.md">odds and ends</a></li>
</ol>
