# context

luxscript supports a simple flavor of [React-style context](https://react.dev/learn/passing-data-deeply-with-context), for passing data deeply down an element subtree without the need to pass it through every component on the way. context works a little like CSS styles: once applied to a node in the tree, it's available in the entire subtree except in sub-sub-trees where it's overridden by a different value for the same context.

to create a context, call the `createContext` function from the top-level module, with an optional string argument which is the name of the context used in error messages if something goes wrong. if you're using TypeScript, annotate it with the type of the context payload (typically an object with some specific shape, but any JavaScript value works; objects are just common to make them easier to extend later).

```ts
// tsc/context/form-id-context.ts

import { createContext } from "luxscript";

type FormIdContext = {
	id: string;
};

export const {
	use:   useFormIdContext,
	layer: FormIdContextLayer,
} = createContext<FormIdContext>();

export default FormIdContextLayer;
```

as you can see, `createContext` returns a plain JavaScript object with two properties: `layer`, a component that can provide a value for the context within its subtree via its `value` prop, and `use`, a function which a component can call to retrieve the (most “local”) value of the context. `use` returns a promise, which resolves to a context value if one exists in the subtree (if the current component is a child of a `layer` for the context) and rejects otherwise. components that use it should be declared as async and `await` the value. (if you don't want a component to always fail to render outside a given context, you can put the `use` call inside a `try`-`catch` block.)

`use` takes one argument, namely the `lux` object of the current component; think of it as an ID that ensures multiple rendering jobs executing in parallel don't get their contexts mixed up with one another. if you're coming from React, note that **`use` is not a “hook”** (luxscript doesn't have hooks; all luxscript components are stateless, since HTML rendering happens statically); its name is a nod to React's [`useContext`](https://react.dev/reference/react/useContext), but the similarity is only superficial.

here's an example of usage of the above context:

```tsx
// tsc/components/form-id.tsx

import Lux                  from "luxscript";
import FormIdContextLayer,
       { useFormIdContext } from "../context/form-id-context.ts";

export const FormWithId: Lux.Component<{ id: string }> = async ({ id }, lux) => {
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

export const Example: Lux.Component = () => {
	return (
		<FormWithId id="my-beautiful-form">
			<FormIdFieldset>
				<FormIdInput type="checkbox" />
				<FormIdInput type="text" />
			</FormIdFieldset>
		</FormWithId>
	);
};
```
```html
<!-- generated/form-id.html -->

<form id="my-beautiful-form">
	<fieldset form="my-beautiful-form">
		<input form="my-beautiful-form" type="checkbox" />
		<input form="my-beautiful-form" type="text" />
	</fieldset>
</form>
```


## nested contexts

a nested context overrides any value given by contexts above it. it's also possible for a context to use the value of the context above to define its own value, for instance to increment it.

here's an example of this “inheritance” property of contexts, using an adaptation of the example given in the React docs as a tutorial for context to define a heading-level-self-incrementing `<section>` component:

```ts
// tsc/context/heading-level-context.ts

import { createContext } from "luxscript";

type Level = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingLevelContext = {
	level: Level;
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
} = createContext<HeadingLevelContext>();

export default HeadingLevelContextLayer;
```
```tsx
// tsc/components/heading-level.tsx

import Lux                        from "luxscript";
import HeadingLevelContextLayer,
       { next,
         useHeadingLevelContext } from "../context/heading-level-context.ts";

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

export const Example: Lux.Component = () => {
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
```
```html
<!-- generated/heading-level.html -->

<section>
	<h2>This is a level 2 heading!</h2>
	<section>
		<h3>This is a level 3 heading!</h3>
	</section>
</section>
<h2>Warning: Outside of context! This heading component will break</h2>
```
