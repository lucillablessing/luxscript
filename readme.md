# luxscript

<img src="./lux.svg" alt="LuX, the minimal SSG" />


## introduction

**luxscript** is a minimal static site generator.

it doesn't parse Markdown or any templating language, doesn't walk your site directory with a glob, doesn't optimize your images, and doesn't add predefined bloat to your HTML. it simply defines components, layouts, and pages as plain JavaScript functions, and seamlessly integrates with [JSX](https://jasonformat.com/wtf-is-jsx/), [TypeScript](https://www.typescriptlang.org/), and [even both at once](https://www.typescriptlang.org/docs/handbook/jsx.html).

input (all examples are runnable, in the `examples` subdirectory in this repository):

```tsx
// tsc/components/hello.tsx

import Lux from "luxscript";

const Hello: Lux.Component = () => {
	return <samp>Hello World!</samp>;
};

export default Hello;
export { Hello as Example };
```
```ts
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

output:

```html
<!-- generated/hello-my-dear.html -->

<samp>Hello World!</samp>
```

for more details (e.g. the necessary tsconfig.json `compilerOptions` to do the above), see the [recipes](./docs/18-recipes.md) section.


## contents

00. [why?](./docs/00-why.md)
01. [the basics](./docs/01-the-basics.md)
02. [adding props](./docs/02-adding-props.md)
03. [passing children](./docs/03-passing-children.md)
04. [directives](./docs/04-directives.md)
05. [the underscore directive](./docs/05-the-underscore-directive.md)
06. [the colon directives](./docs/06-the-colon-directives.md)
07. [context](./docs/07-context.md)
08. [Picoparser](./docs/08-picoparser.md)
09. [injecting raw HTML](./docs/09-injecting-raw-html.md)
10. [render functions](./docs/10-render-functions.md)
11. [renderer settings](./docs/11-renderer-settings.md)
12. [using luxscript without JSX](./docs/12-using-luxscript-without-jsx.md)
13. [using luxscript without TypeScript](./docs/13-using-luxscript-without-typescript.md)
14. [built-in components](./docs/14-builtin-components.md)
15. [the `Traverser` class](./docs/15-the-traverser-class.md)
16. [adding HTML element typings](./docs/16-adding-html-element-typings.md)
17. [recipes](./docs/17-recipes.md)
18. [odds and ends](./docs/18-odds-and-ends.md)
