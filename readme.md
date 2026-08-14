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

for more details (e.g. the necessary tsconfig.json `compilerOptions` to do the above), see the [recipes](./docs/19-recipes.md) section.


## contents

00. [why?](./docs/00-why.md)
01. [the basics](./docs/01-the-basics.md)
02. [the void shibboleth](./docs/02-the-void-shibboleth.md)
03. [adding props](./docs/03-adding-props.md)
04. [passing children](./docs/04-passing-children.md)
05. [directives](./docs/05-directives.md)
06. [the underscore directive](./docs/06-the-underscore-directive.md)
07. [the colon directives](./docs/07-the-colon-directives.md)
08. [context](./docs/08-context.md)
09. [Picoparser](./docs/09-picoparser.md)
10. [injecting raw HTML](./docs/10-injecting-raw-html.md)
11. [render functions](./docs/11-render-functions.md)
12. [renderer settings](./docs/12-renderer-settings.md)
13. [using luxscript without JSX](./docs/13-using-luxscript-without-jsx.md)
14. [using luxscript without TypeScript](./docs/14-using-luxscript-without-typescript.md)
15. [built-in components](./docs/15-builtin-components.md)
16. [the `Traverser` class](./docs/16-the-traverser-class.md)
17. [adding HTML element typings](./docs/17-adding-html-element-typings.md)
18. [recipes](./docs/18-recipes.md)
19. [odds and ends](./docs/19-odds-and-ends.md)
