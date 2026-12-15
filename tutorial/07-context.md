<h1>context</h1>
<a href="06-the-colon-directives.md">❮ previous: the colon directives</a> · <a href="../readme.md">home</a> · <a href="08-picoparser.md">next: Picoparser ❯</a>
<hr/>
<p>
	luxscript supports a simple flavor of <a href="https://react.dev/learn/passing-data-deeply-with-context">React-style context</a>, for passing data deeply down an element subtree without the need to pass it through every component on the way. context works a little like CSS styles: once applied to a node in the tree, it's available in the entire subtree except in sub-sub-trees where it's overridden by a different value for the same context.
</p>
<p>
	to create a context, call the <code>createContext</code> function from the top-level module, with an optional string argument which is the name of the context used in error messages if something goes wrong. if you're using TypeScript, annotate it with the type of the context payload (typically an object with some specific shape, but any JavaScript value works; objects are just common to make them easy to extend later).
</p>

```ts
// ../examples/context/form-id-context.ts

import { createContext } from "@lux/luxscript";

type FormIdContext = {
	"id": string;
};

export const {
	use:   useFormIdContext,
	layer: FormIdContextLayer,
} = createContext<FormIdContext>("formId");

export default FormIdContextLayer;
```
<p>
	as you can see, <code>createContext</code> returns a plain JavaScript object with two properties: <code>layer</code>, a component that can provide a value for the context within its subtree via its <code>value</code> prop, and <code>use</code>, a function which a component can call to retrieve the (most “local”) value of the context. <code>use</code> returns a promise, which resolves to a context value if one exists in the subtree (that is, if the current component is a child of a <code>layer</code> for the context) and rejects otherwise. components that use it should be declared as <code>async</code> and <code>await</code> the value. if you don't want a component to always fail to render outside a given context, you can put the <code>use</code> call inside a <code>try</code>-<code>catch</code> block.
</p>
<p>
	<code>use</code> takes one argument, namely the <code>lux</code> object of the current component. you can think of it as an ID that ensures multiple rendering jobs executing in parallel don't get their contexts mixed up with one another. if you're coming from React, note that <strong><code>use</code> is not a “hook”</strong> (luxscript doesn't have hooks; all luxscript components are stateless, since HTML rendering happens statically); its name is a nod to React's <a href="https://react.dev/reference/react/useContext"><code>useContext</code></a>, but the similarity is only in its API.
</p>
<p>
	here's an example of usage of the above context:
</p>

```tsx
// ../examples/form-id.tsx

import Lux                  from "@lux/luxscript";
import FormIdContextLayer,
       { useFormIdContext } from "./context/form-id-context.ts";

export const FormWithId: Lux.Component<{ "id": string }> = ({
	id,
}, lux) => {
	return (
		<FormIdContextLayer value={{ id }}>
			<form {...lux.props} {...lux.directives} id={id}>
				{lux.children}
			</form>
		</FormIdContextLayer>
	);
};

export const FormIdFieldset: Lux.Component<Lux.AnyProps> = async (_, lux) => {
	const { id } = await useFormIdContext(lux);
	return (
		<fieldset {...lux.props} {...lux.directives} form={id}>
			{lux.children}
		</fieldset>
	);
};

export const FormIdInput: Lux.Component<Lux.AnyProps> = async (_, lux) => {
	const { id } = await useFormIdContext(lux);
	return <input {...lux.props} {...lux.directives} form={id} />;
};

const Example: Lux.Component = () => {
	return (
		<FormWithId id="my-beautiful-form">
			<FormIdFieldset>
				<FormIdInput type="checkbox" />
				<FormIdInput type="text" />
			</FormIdFieldset>
		</FormWithId>
	);
};

export default Example;
```
```html
<form id="my-beautiful-form">
	<fieldset form="my-beautiful-form">
		<input form="my-beautiful-form" type="checkbox" />
		<input form="my-beautiful-form" type="text" />
	</fieldset>
</form>
```
<p>
	(form elements already belong to the form they're part of by default, so this context is not very useful in practice. but it is a neat example of how this automatic behavior of <code>&lt;form&gt;</code> can be recreated with luxscript logic!)
</p>
<h2>nested contexts</h2>
<p>
	a nested context overrides any value given by contexts above it. it's also possible for a context to use the value of the context above to define its own value.
</p>
<p>
	here's an example of nested contexts used to create a custom <code>&lt;section&gt;</code> component that auto-increments its own heading level:
</p>

```ts
// ../examples/context/heading-level-context.ts

import { createContext } from "@lux/luxscript";

type Level = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingLevelContext = {
	"level": Level;
};

export function next(level: Level): Level {
	// sadly we can't have `Math.min(level + 1, 6)`
	// nor `level === 6 ? 6 : level + 1`
	// because in both cases the return type is inferred as `number`
	return (
		level === 1 ? 2 :
		level === 2 ? 3 :
		level === 3 ? 4 :
		level === 4 ? 5 :
		6
	);
}

export const {
	use:   useHeadingLevelContext,
	layer: HeadingLevelContextLayer,
} = createContext<HeadingLevelContext>("headingLevel");

export default HeadingLevelContextLayer;
```

```tsx
// ../examples/heading-level.tsx

import Lux                        from "@lux/luxscript";
import HeadingLevelContextLayer,
       { next,
         useHeadingLevelContext } from "./context/heading-level-context.ts";

export const Heading: Lux.Component = async (_, lux) => {
	try {
		const { level } = await useHeadingLevelContext(lux);
		const HeadingTag: `h${1 | 2 | 3 | 4 | 5 | 6}` = `h${level}`;
		return <HeadingTag>{lux.children}</HeadingTag>;
	} catch {
		return (
			<h2>
				Warning: Outside of context!{" "}
				{lux.children}
			</h2>
		);
	}
};

export const Section: Lux.Component = async (_, lux) => {
	try {
		const { level } = await useHeadingLevelContext(lux);
		const nextLevel = next(level);
		return (
			<HeadingLevelContextLayer value={{ level: nextLevel }}>
				<section>
					{lux.children}
				</section>
			</HeadingLevelContextLayer>
		);
	} catch {
		return (
			<HeadingLevelContextLayer value={{ level: 2 }}>
				<section>
					{lux.children}
				</section>
			</HeadingLevelContextLayer>
		);
	}
};

const Example: Lux.Component = () => {
	return (
		<>
			<Section>
				<Heading>This is a level 2 heading!</Heading>
				<Section>
					<Heading>This is a level 3 heading!</Heading>
				</Section>
			</Section>
			<Heading>This heading component will break</Heading>
		</>
	);
};

export default Example;
```
```html
<section>
	<h2>This is a level 2 heading!</h2>
	<section>
		<h3>This is a level 3 heading!</h3>
	</section>
</section>
<h2>Warning: Outside of context! This heading component will break</h2>
```
<hr/>
<a href="06-the-colon-directives.md">❮ previous: the colon directives</a> · <a href="../readme.md">home</a> · <a href="08-picoparser.md">next: Picoparser ❯</a>
