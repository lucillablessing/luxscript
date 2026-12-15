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
<h2>Picoparser syntax</h2>
<p>
	the Picoparser supports a very small subset of XML syntax, with a few convenience extensions. Picoparser grammar is rather strict, and the Picoparser will error on any parse failure rather than attempting to correct the error.
</p>
<p>
	the following is permitted inside Picoparser input:
</p>
<ul>
	<li>
		<i>raw text</i>, which can contain any character except <code>&lt;</code> followed by what looks like a starting or ending tag, and only recognizes the character references <code>&amp;lt;</code> and <code>&amp;amp;</code>.
		<ul>
			<li>
				unlike XML, the Picoparser allows raw text on the top level: a snippet like <code>this &lt;em&gt;is&lt;/em&gt; valid</code> is valid.
			</li>
			<li>
				<code>&lt;</code> <em>is</em> allowed if followed by anything that doesn't make it look like a starting or ending tag (specifically, anything that isn't one of: an ASCII letter or underscore, <code>/</code> followed by an ASCII letter or underscore, or <code>&gt;</code>). in those cases, it represents itself, and needn't be escaped as <code>&amp;lt;</code>.
			</li>
			<li>
				<code>&lt;</code> is <em>not</em> allowed as the final character. escape it as <code>&amp;lt;</code> in that case.
			</li>
		</ul>
	</li>
	<li>
		<i>elements</i>, which always consist either of a start tag, optional contents, and an end tag, or else only of a void tag. a start tag consists of <code>&lt;</code>, then a <i>tag name</i>, then <code>&gt;</code>; an end tag starts with <code>&lt;/</code> instead of <code>&lt;</code>; a void tag ends with <code>/&gt;</code> instead of <code>&gt;</code>.
		<ul>
			<li>
				unlike in XML, an empty tag name is permitted. the empty start tag is <code>&lt;&gt;</code>; the empty end tag is <code>&lt;/&gt;</code>. there is no empty void tag.
			</li>
			<li>
				non-empty tag names must start with an ASCII letter or underscore, and must continue with ASCII letters, ASCII digits, underscores, or hyphens.
			</li>
			<li>
				like HTML, a space between the starting <code>&lt;</code> or <code>&lt;/</code> and the (non-empty) tag name is not allowed. however, a space <em>after</em> the tag name <em>is</em> allowed.
			</li>
			<li>
				the tag names of the start tag and end tag must either match exactly, or at least one of them must be the empty tag. if both are the empty tag, a <code>Fragment</code> node will be created; if exactly one is the empty tag, it's considered to be an elision of the matching tag name. for instance, <code>&lt;em&gt;hi!&lt;/em&gt;</code> can be written <code>&lt;em&gt;hi!&lt;/&gt;</code>.
			</li>
		</ul>
	</li>
	<li>
		<i>attributes</i> on starting or void tags of elements, which are always either boolean, consisting of just the attribute name, or “full”, consisting of an attribute name, an <code>=</code> character, and a double-quoted string, in that order.
		<ul>
			<li>
				attribute names must be non-empty, and must start with an ASCII letter or underscore and continue with ASCII letters, ASCII digits, underscores, colons, or hyphens.
			</li>
			<li>
				no space is permitted before or after the <code>=</code> sign. a space <em>is</em> permitted after both boolean and “full” attributes, and is in fact necessary <em>between</em> attributes.
			</li>
			<li>
				attribute values must be enclosed in double quotes, and may consist of any character other than <code>"</code>. they only recognize the character references <code>&amp;quot;</code> and <code>&amp;amp;</code>.
			</li>
			<li>
				boolean attributes become boolean attributes in the host component. full attributes, of course, become string-valued. since directive resolution happens when luxscript “runs” components, it's possible to set (string values of) directives in Picoparser input.
			</li>
		</ul>
	</li>
</ul>
<h2>the <code>forward</code> function</h2>
<p>
	because of a limitation of TypeScript, only function components are allowed in the argument to <code>Picoparser.from</code>; the values cannot be simple strings (tag names like <code>"a"</code> or <code>"ul"</code>). however, an easy workaround is to use a function called <code>forward</code>, which is designed to help build simple wrappers around basic HTML elements, which optionally do some transformations on the attributes, without all the typical ceremony. a simple wrapper is constructed like so:
</p>

```ts
const a: Lux.Component = (_, lux) => $("a", ...forward(lux));
```
<p>
	where <code>$</code> is the element factory (<a href="12-using-luxscript-without-jsx.md">more on it below</a>), imported by name from the luxscript module, that is, via <code>import &lbrace; $ &rbrace; from "@lux/luxscript"</code>. the above basically means the same as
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

import Lux, { $, Directives, forward } from "@lux/luxscript";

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
<p>
	first, here's how you could implement a reusable <code>&lt;Picoparsed/&gt;</code> component. (the implementation may vary greatly depending on your needs, but this is a sensible starting point.)
</p>

```tsx
// ../components/picoparsed.tsx

import Lux,
       { $,
         Directives,
         Fragment,
         Picoparser,
         forward }   from "@lux/luxscript";

// this is the only component *both* used as an example in the tutorial
// *and* to make the tutorial itself ;)

namespace Picoparsed {
	export type Children = string;
}

const Picoparsed: Lux.Component<{}, Picoparsed.Children> = (_, lux) => {
	const children = lux.children;
	return (
		<Fragment {...Directives.withAnnotationPlus(lux.directives, "~")}>
			{children.map(parse)}
		</Fragment>
	);
};

const parse = Picoparser.from({
	// add more tag names here to your heart's content.
	// Picoparser will refuse to parse any string with a
	// tag name outside of this list, so this is a safe
	// allowlist.
	"a":        (_, lux) => $("a",    ...forward(lux)),
	"code":     (_, lux) => $("code", ...forward(lux)),
	"i":        (_, lux) => $("i",    ...forward(lux)),
	"Bold":     (_, lux) => $("b",    ...forward(lux)),
	"Emphasis": (_, lux) => $("em",   ...forward(lux)),
});

export default Picoparsed;
```
<p>
	now, you can use it in your project portfolio as follows:
</p>

```tsx
// ../examples/projects-page.tsx

import Lux, { Each } from "@lux/luxscript";
import Picoparsed    from "../components/picoparsed.tsx";

type Project = { "title": string, "blurb": string };

const Projects: Lux.Page = () => {
	const projectsList = (
		Object.entries<Project>(projects)
		.toSorted(([a, ], [b, ]) => a < b ? -1 : a > b ? 1 : 0)
		.map(([, value]) => value)
	);
	return (
		<Each in={projectsList}>{({ it: project }) => (
			<>
				<h2>{project["title"]}</h2>
				<Picoparsed>{project["blurb"]}</Picoparsed>
			</>
		)}</Each>
	);
};

const projects: Record<string, Project> = {
	"luxscript": {
		"title": "luxscript",
		"blurb": "I made an <Bold>amazing</Bold> minimal SSG.",
	},
	"some-other-project": {
		"title": "Some Other Project",
		"blurb": "I did something <Emphasis>else</Emphasis> for once!",
	},
} as const;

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
