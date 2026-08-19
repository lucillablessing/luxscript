# adding props

you've seen how you can add attributes to HTML elements to include them in the generated HTML. you can also specify attributes on *custom components* (in this context they're more commonly known as “[props](https://react.dev/learn/passing-props-to-a-component)”). much like attributes on HTML custom elements, you can name them pretty much anything you like, although there are a few caveats:

- JSX attribute syntax is much stricter than HTML attribute syntax. you can only have attribute names shaped like JavaScript identifiers, plus hyphens (`-`) and colons (`:`) in the middle of the name.
- TypeScript [doesn't even typecheck attributes whose names aren't JavaScript identifiers](https://www.typescriptlang.org/docs/handbook/jsx.html#attribute-type-checking), so it's better to avoid using them for TSX projects and stick to JavaScript identifiers only.
- the names `_` (a single underscore), `$$` (two dollar signs), and anything containing a colon (`:`) are reserved for use by luxscript itself.

you can avoid all these caveats by always naming your props in camelCase, which is the most common convention in React projects.

props can be read on the component definition side in two ways. one way might be more familiar to you if you're coming from React: the first argument to the function you used to define your component is a plain JavaScript object (“associative array”) containing the passed props as its key-value pairs. the other way is more similar to [Astro](https://astro.build/): skip the first argument, and read the *second* argument, which is conventionally called `lux` and which is an object similar to the `Astro` global. it contains, among other things, the field `props`, which holds the props object.

whichever of these two options you choose, if you're working with TypeScript, you additionally need to declare the props type of your component as the first argument to the `Lux.Component` type. you can either inline the type or declare it outside your component. in the examples below, I inlined the type in the React-like definition and put it outside in the Astro-like definition.

here's what this all looks like, put together:

```tsx
// tsc/components/progress-bar-react.tsx

import Lux from "luxscript";

const ProgressBarReact: Lux.Component<{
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

export default ProgressBarReact;
```
```tsx
// tsc/components/progress-bar-astro.tsx

import Lux from "luxscript";

namespace ProgressBarAstro {
	export type Props = {
		"progress": "none" | "half" | "done";
	};
}

const ProgressBarAstro: Lux.Component<ProgressBarAstro.Props> = (_, lux) => {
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

export default ProgressBarAstro;
```
```tsx
// tsc/components/progress-bars.tsx

import Lux              from "luxscript";
import ProgressBarAstro from "./progress-bar-astro.tsx";
import ProgressBarReact from "./progress-bar-react.tsx";

const ProgressBars: Lux.Component = () => {
	return (
		<>
			<ProgressBarReact progress="none" />
			<ProgressBarAstro progress="half" />
			<ProgressBarReact progress="done" />
		</>
	);
};

export default ProgressBars;
export { ProgressBars as Example };
```
```html
<!-- generated/progress-bars.html -->

<progress max="100" value="0">0%</progress>
<progress max="100" value="50">50%</progress>
<progress max="100" value="100">100%</progress>
```

with custom components, you aren't just limited to strings and `true` as the possible types of your prop values: you can pass any JavaScript expression by enclosing it in curly braces. in general, curly braces are the way to embed JavaScript expressions in JSX.

```tsx
// tsc/components/progress-bar-dynamic.tsx

import Lux from "luxscript";

const ProgressBarDynamic: Lux.Component<{
	"progress": number;
}> = ({ progress }) => {
	const percentage = 100 * progress;
	return <progress max="100" value={percentage}>{percentage}%</progress>;
};

export const Example: Lux.Component = () => {
	return (
		<>
			<ProgressBarDynamic progress={0.25} />
			<ProgressBarDynamic progress={0.50} />
			<ProgressBarDynamic progress={0.75} />
		</>
	);
};

export default ProgressBarDynamic;
```
```html
<!-- generated/progress-bar-dynamic.html -->

<progress max="100" value="25">25%</progress>
<progress max="100" value="50">50%</progress>
<progress max="100" value="75">75%</progress>
```

in fact, as you saw in the example just above, even HTML elements aren't limited to only strings and `true` as attributes. they can actually take any *primitive*, which luxscript defines as the type `undefined | null | boolean | string | number | bigint`. of these, `undefined`, `null`, and `false` will be ignored, `true` will be output as a boolean attribute, and strings, numbers, and bigints (the *string-like* primitives) will be converted to strings. if HTML elements are found having attributes of any other type, luxscript will error.
