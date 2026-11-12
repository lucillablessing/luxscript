<h1>Picoparser</h1>
<a href="07-context.md">❮ previous: context</a> · <a href="../readme.md">home</a> · <a href="09-injecting-raw-html.md">next: injecting raw HTML ❯</a>
<hr/>
<p>
	the Picoparser is a feature of luxscript that allows you to inject <em>string</em> snippets of X(HT)ML into the luxscript node tree in a <em>safe</em> way. this is useful, for instance, if you're building something like a dictionary site and taking the data from a JSON or TOML file, and you want to be able to include safe luxscript markup in such files. this is <em>not</em> the injection of raw HTML; it supports XML tags with arbitrary names, not just HTML element names, and it will properly error on invalid markup and everything. <a href="09-injecting-raw-html.md">luxscript also lets you, separately, inject raw HTML</a>.
</p>
<p>
	to initialize the Picoparser, call <code>from</code>, the sole function of the <code>Picoparser</code> module, with a plain JavaScript object as its only argument. its keys are the names of to-be-called components as they appear in the to-be-parsed string, and its values are the actual corresponding components that should be called. since the parsed string can pass whatever combination of props to its components, you may only provide components that are capable of taking whatever prop object of strings and working with that; in other words, a <code>Lux.Component&lt;P&gt;</code> where <code>P</code> is either <code>&lbrace;&rbrace;</code> or <code>Record&lt;string, string&gt;</code>. (any component annotated as a bare <code>Lux.Component</code> is, by default, a <code>Lux.Component&lt;&lbrace;&rbrace;&gt;</code>, so that also works.)
</p>
<p>
	the result of <code>Picoparser.from</code> is a function, usually assigned to a variable <code>parse</code>, which you can call with a string to parse it and get a promise, which resolves to the parsed luxscript subtree if parsing is successful and rejects otherwise. again, declare components using the Picoparser as <code>async</code> and <code>await</code> this subtree if you're planning to process it further. (if you just want to put it inside a JSX expression, promises are supported there out of the box, so you don't need to await them manually in that case.)
</p>
<p>
	if you're working with a Picoparser from multiple sources, consider creating a helper component that handles the binding to the Picoparser, especially if the list of available components is constant throughout your whole project. that way, you can declare only the glue component as async, since components don't suffer from the function-coloring problem. see the last section of this chapter for an example.
</p>
<h2>the <code>forward</code> function</h2>
<p>
	because of a limitation of TypeScript, only function components are allowed in the argument to <code>Picoparser.from</code>; the values cannot be simple strings (tag names like <code>"a"</code> or <code>"ul"</code>). however, an easy workaround is to use a function called <code>forward</code>, which is designed to help build simple wrappers around basic HTML elements, which optionally do some transformations on the attributes, without all the typical ceremony. a simple wrapper is constructed like so:
</p>

```ts
const a: Lux.Component = (_, lux) => $("a", ...forward(lux));
```
<p>
	where <code>$</code> is the element factory (<a href="12-using-luxscript-without-jsx.md">more on it below</a>), imported by name from the luxscript module, that is, via <code>import &lbrace; $ &rbrace; from "luxscsript"</code>. the above basically means the same as
</p>

```tsx
const a: Lux.Component = (_, lux) => <a {...lux.props} {...lux.directives}>{lux.children}</a>;
```
<p>
	except with less boilerplate for if you do this tens of times.
</p>
<p>
	you can also pass an optional second argument to <code>forward</code>, which is a “transformation pipe” (of type <code>Lux.ForwardPipe</code>) that transforms the element's props, directives, and children. it accepts them as three arguments in that order and returns a triple of them in the same order. this way you can make wrappers that also, for instance, always apply the <code>_="$"</code> directive on a <code>&lt;br/&gt;</code> element, giving you an alternative way to write the paragraph from the layout sigils example.
</p>

```tsx
// ../examples/dollar-br.tsx

import Lux, { $, Directives, forward } from "luxscript";

export const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

export const Br: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

const Example: Lux.Component = () => {
	return (
		<p _="=">
			there's no newline here,<br/>
			but here<Br/>
			there is!
		</p>
	);
};

export default Example;
```
```html
<p>
	there's no newline here,<br/>but here<br/>
	there is!
</p>
```
<h2>Picoparser example</h2>
<p>
	here's a minimal worked example of using the Picoparser in a real project. let's say you have a personal website where you want to generate a project portfolio based on a JSON file, where some string entries should be allowed to contain markup that you want to inject safely.
</p>

```json
{
	"luxscript": {
		"title": "luxscript",
		"blurb": "I made an <Bold>amazing</Bold> minimal SSG."
	},
	"some-other-project": {
		"title": "Some Other Project",
		"blurb": "I did something <Emphasis>else</Emphasis> for once!"
	}
}
```

```tsx
// ../examples/picoparsed.tsx

import Lux, { $, Fragment, Picoparser, forward } from "luxscript";

const parse = Picoparser.from({
	"Link":     (_, lux) => $("a",  ...forward(lux)),
	"Bold":     (_, lux) => $("b",  ...forward(lux)),
	"Emphasis": (_, lux) => $("em", ...forward(lux)),
	"Italic":   (_, lux) => $("i",  ...forward(lux)),
});

const Picoparsed: Lux.Component<{}, string> = async (_, lux) => {
	const children = lux.children;
	const contents = children.join(" ");
	return <Fragment _="~">{await parse(contents)}</Fragment>;
};

export default Picoparsed;
```

```tsx
// ../examples/projects-page.tsx

import Lux        from "luxscript";
import Picoparsed from "./picoparsed.tsx";
import projects   from "../files/example-projects.json" with { type: "json" };

type Project = typeof projects[keyof typeof projects];

const Projects: Lux.Page = () => {
	const renderedProjects = (
		Object.entries<Project>(projects)
		.toSorted(([a, ], [b, ]) => a < b ? -1 : a > b ? 1 : 0)
		.map(([, project]) => (
			<>
				<h2>{project.title}</h2>
				<Picoparsed>{project.blurb}</Picoparsed>
			</>
		))
	);
	return <>{renderedProjects}</>;
};

export default Projects;
```
```html
<h2>luxscript</h2>
I made an <b>amazing</b> minimal SSG.
<h2>Some Other Project</h2>
I did something <em>else</em> for once!
```
<hr/>
<a href="07-context.md">❮ previous: context</a> · <a href="../readme.md">home</a> · <a href="09-injecting-raw-html.md">next: injecting raw HTML ❯</a>
