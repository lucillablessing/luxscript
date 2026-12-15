<h1>injecting raw HTML</h1>
<a href="08-picoparser.md">❮ previous: Picoparser</a> · <a href="../readme.md">home</a> · <a href="10-render-functions.md">next: render functions ❯</a>
<hr/>
<p>
	like almost every static site generator, templating engine, or what have you, luxscript provides a mechanism to include unescaped HTML. <strong>this is almost always a bad idea</strong>, as it obviously completely bypasses luxscript's “smartness” about how to emit HTML that is most likely to be pretty and valid, and you should do it only if there really is no other way to achieve what you want.
</p>
<p>
	before you reach for this option:
</p>
<ul>
	<li>consider if you can make that portion of HTML with luxscript JSX instead.</li>
	<li>if not (because it's given as a string), consider if you can use the <a href="08-picoparser.md">Picoparser</a> instead.</li>
</ul>
<p>
	if both of these are out of the question, e.g. for use cases like the inclusion of output of third-party tools that generate dense, big HTML (such as <a href="https://katex.org">KaTeX</a>) in your workflow, which would <em>kill</em> performance to picoparse, then you could consider this option. the risk is not as terrible as it would be if luxscript were a frontend framework, since then you could be juggling <em>user input</em> (the horror!), whereas here, hopefully, all the input comes directly or indirectly from you. still, if you don't know what you're doing, there's a high chance you'll create invalid or at least ugly HTML by accident.
</p>
<p>
	to inject raw HTML, use the <code>unsafe</code> function. unlike you might expect, it doesn't take the HTML string as an argument; rather, you pass it a <em>function</em>, which accepts a raw HTML factory – a function that enchants a string with a spell that prevents it from being HTML-escaped – as its only argument, and whatever you create in this function using the factory is what will be rendered. this factory is not available as an import; it can only be reached using this one extra layer of wrapping in <code>unsafe</code>. in other words, call <code>unsafe(f)</code> and it will render <code>f(rawHtml)</code>, where <code>rawHtml</code> is the raw HTML factory. the idea with the extra layer of wrapping is that it's designed to resemble <a href="https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html">Rust's <code>unsafe</code> blocks</a>, in order to make you delimit more clearly exactly where you're being unsafe. here's an example:
</p>

```tsx
// ../examples/ugly-html.tsx

import Lux, { unsafe } from "@lux/luxscript";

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
```
```html
<p>the ugly layout of this will be lost</p>
<p
				>but not of this</p>
			
```
<hr/>
<a href="08-picoparser.md">❮ previous: Picoparser</a> · <a href="../readme.md">home</a> · <a href="10-render-functions.md">next: render functions ❯</a>
