# injecting raw HTML

like almost every static site generator, templating engine, or what have you, luxscript provides a mechanism to include unescaped HTML. **this is almost always a bad idea**, as it obviously completely bypasses luxscript's “smartness” about how to emit HTML that is most likely to be pretty and valid, and you should do it only if there really is no other way to achieve what you want.

before you reach for this option:

* consider if you can make that portion of HTML with luxscript JSX instead.
* if not (because it's given as a string), consider if you can use the [Picoparser](./09-picoparser.md) instead.

if both of these are out of the question, e.g. for use cases like the following:

* the need for an inline `<style>` or `<script>` tag, whose contents shouldn't get their special characters like `<` escaped with HTML character references;
* the inclusion of output of third-party tools that generate dense, big HTML (such as [KaTeX](https://katex.org/)) in your workflow, which would *kill* performance to picoparse,

then you could consider this option. the risk is not as terrible as it would be if luxscript were a frontend framework, since then you could be juggling *user input* (the horror!), whereas here, hopefully, all the input comes directly or indirectly from you. still, if you don't know what you're doing, there's a high chance you'll create invalid or at least ugly HTML by accident.

to inject raw HTML, use the `unsafe` function. unlike you might expect, it doesn't take the HTML string as an argument. rather, you pass it an *anonymous function*, whose only argument is a raw HTML factory, and whatever you create on the inside with this factory is what will be rendered. in other words, call `unsafe(f)` and it will render `f(rawHtml)`. the idea is that it's designed to resemble [Rust `unsafe` blocks](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html), in order to make you delimit more clearly exactly where you're being unsafe. here's an example:

```tsx
// tsc/components/ugly-html.tsx

import Lux, { unsafe } from "luxscript";

const UglyHtml: Lux.Component = () => {
	return unsafe(html => (
		<>
			<p
				>the ugly layout of this will be lost</p>
			{html(`<p
				>but not of this</p>
			`)}
		</>
	));
};

export default UglyHtml;
export { UglyHtml as Example };
```
```html
<!-- generated/ugly-html.html -->

<p>the ugly layout of this will be lost</p>
<p
				>but not of this</p>
```
