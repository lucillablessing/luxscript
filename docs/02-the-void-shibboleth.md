# the void shibboleth

if you've already started playing around with luxscript, perhaps you've noticed that the output for some HTML void elements is invalid HTML:

```tsx
// tsc/components/picture.tsx

import Lux from "luxscript";

const Picture: Lux.Component = () => {
	return (
		<picture>
			<source src="./hero.webp" />
			<img src="./hero.png" />
		</picture>
	);
};

export default Picture;
export { Picture as Example };
```
```html
<!-- generated/picture.html -->

<picture>
	<source src="./hero.webp"></source>
	<img src="./hero.png" />
</picture>
```

uh oh! both `<img/>` and `<source/>` are [void elements](https://developer.mozilla.org/en-US/docs/Glossary/Void_element), and yet luxscript generated an end tag for the latter!

this is an intentional disfeature of luxscript, and the reason for it is the mismatch between void element semantics in JSX versus HTML, combined with the design choice to encode as little non-“timeless” knowledge about HTML into luxscript as possible. void elements in JSX are just syntax sugar for empty elements (the JSX expressions `<img/>` and `<img></img>` both transpile to the same thing), and luxscript doesn't have a complete list of HTML void elements anywhere, because such a list could become incomplete at any moment by the HTML specification evolving. at the same time, it would be very tedious to have luxscript not know *any* void elements and to need to correct it on every setup. I settled for a compromise: luxscript only knows of the top six most common HTML void elements (`<br/>`, `<hr/>`, `<img/>`, `<input/>`, `<link/>`, `<meta/>`), which are so widespread across websites that they're less likely to become deprecated than the flavor of JavaScript that luxscript is written in.

you can tell luxscript about more void elements by tweaking your build process:

```tsx
// tsc/build/picture-good-build-script.ts

import files        from "node:fs/promises";
import path         from "node:path";
import { Renderer } from "luxscript";
import Picture      from "../components/picture.tsx";

await Renderer.runSite({
	"good-picture": Picture,
}, {
	// add the line below to your build script
	"htmlVoidElements": { "source": true },
}, (name, contents) => {
	return files.writeFile(path.join(
		import.meta.dirname,
		`../../generated/${name}.html`,
	), contents);
});
```
```html
<!-- generated/good-picture.html -->

<picture>
	<source src="./hero.webp" />
	<img src="./hero.png" />
</picture>
```

this `{ "htmlVoidElements": { "source": true } }` is one of luxscript's *renderer settings*, which are luxscript's way to control your output. specifically, this setting defines additional HTML void elements beyond the ones luxscript knows, in this case `<source/>`. if you're using multiple `Renderer` entry points, and you find this tedious to attach to every one of them, consider putting the common parts of your renderer settings in a separate file and including them into each entry point with the spread operator. note that if you tell luxscript about an HTML void element and then give it children anyway (or give children to one of the void elements it knows by default), it will recognize that and give you an error.

[you'll learn much more about the renderer settings later](./12-renderer-settings.md). for now, just know that the setting `htmlVoidElements`, set to a plain JavaScript object whose keys are HTML tag names and whose values are `true`, informs luxscript that those tag names are void elements.
