# Picoparser

the Picoparser is an optional feature of luxscript that allows you to inject *string* snippets of X(HT)ML into the luxscript node tree in a *safe* way. this is useful, for instance, if you're building something like a dictionary site and taking the data from a JSON or TOML file, and you want to be able to include safe luxscript markup in such files. this is *not* the injection of raw HTML; you can include XML tags with arbitrary names (not just HTML element names) and it will properly error on invalid markup and everything. [luxscript also lets you, separately, inject raw HTML](./09-injecting-raw-html.md).

at the moment, the Picoparser is dependent on the sole optional dependency of luxscript, namely @rgrove's [parse-xml](https://www.npmjs.com/package/@rgrove/parse-xml) XML parser (which itself has no dependencies). in a future major version of luxscript, this parser is planned to be replaced by a native parser, to closer match the syntax that we actually need. (the XML parser, for instance, parses `CDATA` and XML comments, and it's not until luxscript picks up the parse result that they get rejected; on the flipside, the XML parser rejects fragments like `this is some <i>text</i>` because an XML document must have a top level element. it'd also be cool if we had syntax sugar like `<Link>text</>` for `<Link>text</Link>`, but I digress.)

to initialize the Picoparser, call `from`, the sole function of the `Picoparser` module, with a plain JavaScript object as its only argument. its keys are the names of to-be-called components as they appear in the to-be-parsed string, and its values are the actual corresponding components that should be called. since the parsed string can pass whatever combination of props to its components, you may only provide components that are capable of taking whatever prop object of strings and working with that; in other words, a `Lux.Component<P>` where `P` is either `{}` or `Record<string, string>`. (any component annotated as a bare `Lux.Component` is, by default, a `Lux.Component<{}>`, so that also works.)

the result of `Picoparser.from` is a function, usually called `parse`, which you can call with a string to parse it and get a promise, which resolves to the parsed luxscript subtree if parsing is successful and rejects otherwise. again, declare components using the Picoparser as `async` and `await` the value of this function if you're planning to process it further – if you just want to put it inside a JSX expression, promises are supported there out of the box, so you don't need to do that.

if you're working with a Picoparser from multiple sources, consider creating a helper component that handles the binding to the Picoparser, especially since the list of available components is constant throughout your whole project. that way, you can declare only the glue component as async. [see below for an example](#picoparser-example).


## the `forward` function

because of a limitation of TypeScript, only function components are allowed in the argument to `Picoparser.from`; the values cannot be simple strings (tag names like `"a"` or `"ul"`). however, an easy workaround is to use the `forward` function, which is designed to build simple wrappers around basic HTML elements (that optionally do some transformations on the attributes) without all the ceremony. a simple wrapper is constructed like so:

```ts
const a: Lux.Component = (_, lux) => $("a", ...forward(lux));
```

where `$` is the element factory ([more on it below](./12-using-luxscript-without-jsx.md)), imported by name from the luxscript module, that is, via `import { $ } from "luxscript"`. the above basically means the same as

```tsx
const a: Lux.Component = (_, lux) => <a {...lux.props} {...lux.directives}>{lux.children}</a>;
```

except with less boilerplate for if you do this tens of times.

you can also pass an optional second argument to `forward`, which is a “transformation pipe” (of type `Lux.ForwardPipe`) that transforms the element's props, directives, and children. it accepts them as three arguments in that order and returns a triple of them in the same order. this way you can make wrappers that also, for instance, always apply the `_="$"` directive on a `<br/>` element, giving you an alternative way to write the paragraph from the [layout sigils example](./05-the-underscore-directive.md#layout-sigils):

```tsx
// tsc/components/dollar-br.tsx

import Lux, { $, Directives, forward } from "luxscript";

const brPipe: Lux.ForwardPipe = function(props, directives, children) {
	return [props, Directives.withAnnotationPlus(directives, "$"), children];
};

const Br: Lux.Component = (_, lux) => $("br", ...forward(lux, brPipe));

export const Example: Lux.Component = () => {
	return (
		<p _="=">
			there's no newline here,<br/>
			but here<Br/>
			there is!
		</p>
	);
};

export default Br;
```
```html
<!-- generated/dollar-br.html -->

<p>
	there's no newline here,<br/>but here<br/>
	there is!
</p>
```


## Picoparser example

here's a minimal example of using the Picoparser in a real project. let's say you have a personal website where you want to generate the projects page based on a JSON file, where some string entries should be able to contain markup.

```json5
// tsc/data/projects.json

{
	"luxscript": {
		"title": "luxscript",
		"blurb": "I made an <Bold>amazing</Bold> minimal SSG."
	},
	"luhta": {
		"title": "luhta",
		"blurb": "a set of simple wrappers around HTML elements for luxscript."
	}
}
```
```tsx
// tsc/components/picoparsed.tsx

import Lux,
       { $,
         Picoparser,
         forward }   from "luxscript";

const Picoparsed: Lux.Component<{}, string> = async (_, lux) => {
	const contents = lux.children.join(" ");
	const parse = Picoparser.from({
		"_":      Lux.Fragment,
		"Bold":   (_, lux) => $("b", ...forward(lux)),
		"Italic": (_, lux) => $("i", ...forward(lux)),
		"Link":   (_, lux) => $("a", ...forward(lux)),
	});
	return <>{await parse(`<_ _="~">${contents}</_>`)}</>;
};

export default Picoparsed;
```
```tsx
// tsc/components/projects.tsx

import Lux        from "luxscript";
import Picoparsed from "./picoparsed.tsx";
import projects   from "../data/projects.json" with { type: "json" };

type Project = typeof projects[keyof typeof projects];

const Projects: Lux.Component = () => {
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
export { Projects as Example };
```
```html
<!-- generated/projects.html -->

<h2>luhta</h2>
a set of simple wrappers around HTML elements for luxscript.
<h2>luxscript</h2>
I made an <b>amazing</b> minimal SSG.
```
