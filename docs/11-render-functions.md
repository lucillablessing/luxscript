# render functions

once you have some luxscript components, you probably want to render them to HTML. luxscript provides a few functions to do so, all in the `Renderer` module.

if you just want to render a single luxscript component, use the `render` function. it takes a luxscript node tree (the output of a luxscript JSX expression) and returns a promise. if no errors happen during evaluation of the node tree, this promise resolves to a string of HTML. otherwise, it rejects. (recall that a luxscript JSX expression *itself* does not invoke its components as functions; they are evaluated lazily, only once a tree is *traversed* in some form, e.g. during rendering.)

```tsx
// tsc/build/render-single.tsx

import files             from "node:fs/promises";
import path              from "node:path";
import Lux, { Renderer } from "luxscript";
import Hello             from "../components/hello.tsx";

await files.writeFile(
	path.join(import.meta.dirname, "../../generated/test.html"),
	await Renderer.render(<Hello/>),
);
```
```html
<!-- generated/test.html -->

<samp>Hello World!</samp>
```

`render` can optionally take a second argument, which is a [renderer settings](./12-renderer-settings.md) object; for that, see the corresponding section.

if you want to render many luxscript components at once, use the `renderSite` or `runSite` functions. `renderSite` takes the same optional second argument as `render` (that is, a renderer settings object). however, its first argument is not a JSX expression, but rather a plain JavaScript object with arbitrary string keys and nullary luxscript function components as values. luxscript will attempt to render each one (passing it empty props and children; i.e. turning each function `Component` into `<Component/>`) and return a promise that resolves to a new object with the same keys and with the rendered HTML strings as values. if any component fails to render, the promise will immediately reject.

```tsx
// tsc/build/render-multiple.ts

import files        from "node:fs/promises";
import path         from "node:path";
import { Renderer } from "luxscript";
import Hello        from "../components/hello.tsx";
import ThreeHellos  from "../components/three-hellos.tsx";

await files.writeFile(
	path.join(import.meta.dirname, "../../generated/test.json"),
	JSON.stringify(await Renderer.renderSite({
		"hello":        Hello,
		"three-hellos": ThreeHellos,
	})),
);
```
```json5
// generated/test.json

{"hello":"<samp>Hello World!</samp>\n","three-hellos":"<div>\n\t<samp>Hello World!</samp>\n\t<samp>Hello World!</samp>\n\t<samp>Hello World!</samp>\n</div>\n"}
```

`runSite` is similar to `renderSite`, except instead of returning the plain object itself, it accepts yet another argument, namely a callback to be executed for each `(key, value)` pair of the object resolved by `renderSite`. the intended use of this is to write files. the callback may be async. we've seen an example of this at the very beginning of this tutorial.

```tsx
// tsc/build/my-build-script.ts

import files        from "node:fs/promises";
import path         from "node:path";
import { Renderer } from "luxscript";
import Hello        from "../components/hello.tsx";

await Renderer.runSite({
	"hello-my-dear": Hello,
}, {
	/* settings */
}, (name, contents) => {
	return files.writeFile(path.join(
		import.meta.dirname,
		`../../generated/${name}.html`,
	), contents);
});
```

luxscript doesn't provide any higher-level mechanisms than `runSite` for generating HTML files. the idea is to keep it simple and to keep the power over what's happening with your repository with *you*. also, this way luxscript itself can be independent of Node.js or any other one specific JavaScript runtime. you can in theory even use luxscript in browsers, if you're a true mad scientist! (though be aware that luxscript's source code contains JavaScript features that might still be considered “newly available” by MDN. consider downleveling, bundling, and minifying luxscript if you really want to do that, though you're on your own in that territory.)
