<h1>renderer settings</h1>
<a href="10-render-functions.md">❮ previous: render functions</a> · <a href="../readme.md">home</a> · <a href="12-using-luxscript-without-jsx.md">next: using luxscript without JSX ❯</a>
<hr/>
<p>
	the second argument of every function in the <code>Renderer</code> module is a <em>renderer settings</em> object. it allows you to globally control the visual output of your HTML. skipping any options will set those options to their default values, and not specifying this argument at all or passing <code>undefined</code> will set all options to their defaults. the valid keys of this settings object are described below.
</p>
<h2><code>additionalEscapes</code></h2>
<ul>
	<li>type: <code>Record&lt;string, string&gt;</code></li>
	<li>default: <code>&lbrace;&rbrace;</code></li>
</ul>
<p>
	<code>additionalEscapes</code> is a plain JavaScript object whose keys must be nonempty strings and whose values are <a href="https://developer.mozilla.org/en-US/docs/Glossary/Character_reference">well-formed HTML character references</a>, which, if they're decimal or hexadecimal character references, must really encode the corresponding strings. (note that the keys <em>aren't</em> required to be single Unicode characters, as some character references do in fact encode graphemes consisting of multiple Unicode code points.) if any key-value pair doesn't satisfy these restrictions, luxscript will point it out and error. beware that, if a character reference is <em>named</em> (like <code>&amp;lt;</code>; not decimal like <code>&amp;#60;</code> nor hexadecimal like <code>&amp;#x3c;</code>), then <strong>luxscript doesn't check if it really encodes the replaced Unicode character</strong>. this is because the list of HTML5 named character references is too big for luxscript to depend on.
</p>
<p>
	whenever luxscript emits text, it will replace any Unicode characters specified as a key in <code>additionalEscapes</code> with the corresponding HTML character reference. this setting exists mostly because JSX itself resolves character references for things like <code>&amp;nbsp;</code>, and if you'd rather include the references verbatim in your output HTML instead of the literal characters, you'd need to doubly escape them, which is ugly. since this setting was added to solve a JSX-specific problem, you likely won't need it if <a href="12-using-luxscript-without-jsx.md">you're not using JSX</a>.
</p>
<p>
	the entries of <code>additionalEscapes</code> apply to the escaping of both text and attributes. currently, customizing the escaping in text and attributes separately from one another is not supported. also, it's not possible to disable the default escaping of <code>&lt;</code> in text and <code>"</code> in attributes. they and <code>&amp;</code> are always escaped, regardless of the value of this setting.
</p>

```tsx
// ../examples/settings/additional-escapes.tsx

import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const AdditionalEscapes: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ additionalEscapes: {} },
			{ additionalEscapes: { ">": "&gt;" } },
		]}>
			<h2 _="~">
				the <code>{"<p>"}</code> element
			</h2>
		</SettingDiff>
	);
};

export default AdditionalEscapes;
```
```
╭─────────────────────────────────────────────╮
│ <h2>the <code>&lt;p></code> element</h2>    │
│                                             │
├─────────────────────────────────────────────┤
│ <h2>the <code>&lt;p&gt;</code> element</h2> │
│                                             │
╰─────────────────────────────────────────────╯
```
<h2><code>allCapsDoctype</code></h2>
<ul>
	<li>type: <code>boolean</code></li>
	<li>default: <code>true</code></li>
</ul>
<p>
	this setting controls if the “doctype” part of a doctype declaration is emitted in all-caps (<code>&lt;!DOCTYPE&gt;</code>) or all-lowercase (<code>&lt;!doctype&gt;</code>). (the casing of the “html” part is controlled by the <code>&lt;Doctype/&gt;</code> component itself: <code>&lt;Doctype is="HTML" /&gt;</code> renders <code>&lt;!DOCTYPE HTML&gt;</code>, and so on.)
</p>

```tsx
// ../examples/settings/all-caps-doctype.tsx

import Lux, { Doctype } from "luxscript";
import SettingDiff      from "../../components/setting-diff.tsx";

const AllCapsDoctype: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ allCapsDoctype: true },
			{ allCapsDoctype: false },
		]}>
			<Doctype/>
		</SettingDiff>
	);
};

export default AllCapsDoctype;
```
```
╭─────────────────╮
│ <!DOCTYPE html> │
│                 │
├─────────────────┤
│ <!doctype html> │
│                 │
╰─────────────────╯
```
<h2><code>documentMode</code></h2>
<ul>
	<li>type: <code>"html" | "text"</code></li>
	<li>default: <code>"html"</code></li>
</ul>
<p>
	whether the top-level “document mode” is “HTML-like” or “text-like”. by default, luxscript assumes it needs to generate HTML, but you can also use luxscript as a pure templating engine that just generates raw text exclusively from function components. in “text mode”, several HTML-specific kinds of nodes are banned (and luxscript will error if it encounters them), namely HTML elements, HTML comments, and doctype declarations. moreover, no HTML escaping takes place, and the <code>additionalEscapes</code> setting has no effect.
</p>

```tsx
// ../examples/settings/document-mode.tsx

import Lux, { _ }  from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const DocumentMode: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ documentMode: "html" },
			{ documentMode: "text" },
		]}>
			<_ _="~">I sometimes escape my {"<"} sign</_>
		</SettingDiff>
	);
};

export default DocumentMode;
```
```
╭─────────────────────────────────╮
│ I sometimes escape my &lt; sign │
│                                 │
├─────────────────────────────────┤
│ I sometimes escape my < sign    │
│                                 │
╰─────────────────────────────────╯
```
<h2><code>finalNewline</code></h2>
<ul>
	<li>type: <code>boolean</code></li>
	<li>default: <code>true</code></li>
</ul>
<p>
	whether to output an additional newline at the end of the file.
</p>

```tsx
// ../examples/settings/final-newline.tsx

import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const FinalNewline: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ finalNewline: true },
			{ finalNewline: false },
		]}>
			<p>Hello World!</p>
		</SettingDiff>
	);
};

export default FinalNewline;
```
```
╭─────────────────────╮
│ <p>Hello World!</p> │
│                     │
├─────────────────────┤
│ <p>Hello World!</p> │
╰─────────────────────╯
```
<h2><code>htmlVoidTrailingSlash</code></h2>
<ul>
	<li>type: <code>boolean</code></li>
	<li>default: <code>true</code></li>
</ul>
<p>
	whether to write trailing slashes on HTML void elements. this setting has no effect on foreign empty elements; those will always have a trailing slash if they're written as self-closing.
</p>

```tsx
// ../examples/settings/html-void-trailing-slash.tsx

import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const HtmlVoidTrailingSlash: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ htmlVoidTrailingSlash: true },
			{ htmlVoidTrailingSlash: false },
		]}>
			<p _="~">some<br/>line<br/>breaks</p>
		</SettingDiff>
	);
};

export default HtmlVoidTrailingSlash;
```
```
╭─────────────────────────────────╮
│ <p>some<br/>line<br/>breaks</p> │
│                                 │
├─────────────────────────────────┤
│ <p>some<br>line<br>breaks</p>   │
│                                 │
╰─────────────────────────────────╯
```
<h2><code>indentationString</code></h2>
<ul>
	<li>type: <code>string</code></li>
	<li>default: <code>"\t"</code> (a single horizontal tab character)</li>
</ul>
<p>
	the string to use for indentation. an indentation level of <var>n</var> will be emitted as <var>n</var> repetitions of this string. luxscript ensures that this string matches the regex <code>/^(?:\x20*|\t)$/</code> (that is, exactly one horizontal tab or any number of spaces), and will error if it doesn't. you can set it to <code>""</code> (an empty string), especially when paired together with <code>newlineString</code>, to make minified HTML output.
</p>

```tsx
// ../examples/settings/indentation-string.tsx

import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const IndentationString: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ indentationString: "    " },
			{ indentationString: "" },
		]}>
			<p _="|">
				<em>hello with indentation, or without!</em>
			</p>
		</SettingDiff>
	);
};

export default IndentationString;
```
```
╭──────────────────────────────────────────────────╮
│ <p>                                              │
│     <em>hello with indentation, or without!</em> │
│ </p>                                             │
│                                                  │
├──────────────────────────────────────────────────┤
│ <p>                                              │
│ <em>hello with indentation, or without!</em>     │
│ </p>                                             │
│                                                  │
╰──────────────────────────────────────────────────╯
```
<h2><code>indentHtmlTag</code></h2>
<ul>
	<li>type: <code>boolean</code></li>
	<li>default: <code>true</code></li>
</ul>
<p>
	whether to also increase the indentation level around the <code>&lt;html&gt;</code> tag. if this is set to <code>false</code>, then <code>&lt;html&gt;</code> will be special-cased in that its indentation level will <em>not</em> increase. this setting is provided because the practice of keeping <code>&lt;html&gt;</code> unindented is common in handwritten HTML.
</p>

```tsx
// ../examples/settings/indent-html-tag.tsx

import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const IndentHtmlTag: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ indentationString: "    ", indentHtmlTag: true },
			{ indentationString: "    ", indentHtmlTag: false },
		]}>
			<html _="|">
				<body _="|">
					hello indented once or twice!
				</body>
			</html>
		</SettingDiff>
	);
};

export default IndentHtmlTag;
```
```
╭───────────────────────────────────────╮
│ <html>                                │
│     <body>                            │
│         hello indented once or twice! │
│     </body>                           │
│ </html>                               │
│                                       │
├───────────────────────────────────────┤
│ <html>                                │
│ <body>                                │
│     hello indented once or twice!     │
│ </body>                               │
│ </html>                               │
│                                       │
╰───────────────────────────────────────╯
```
<h2><code>newlineString</code></h2>
<ul>
	<li>type: <code>string</code></li>
	<li>default: <code>"\n"</code> (a single line feed character)</li>
</ul>
<p>
	the string to use to separate lines. much like <code>indentationString</code>, luxscript ensures that it's a valid “newline-like” string: it must match the regex <code>/^\r?\n?$/</code>, meaning it must be the empty string, a CR, an LF, or a CRLF sequence. you can set it to <code>""</code>, especially together with <code>indentationString</code>, for minified output.
</p>

```tsx
// ../examples/settings/newline-string.tsx

import Lux, { _ }  from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const NewlineString: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ newlineString: "\n" },
			{ newlineString: "" },
		]}>
			<_ _="|">
				<p>char</p>
				<p>table</p>
			</_>
		</SettingDiff>
	);
};

export default NewlineString;
```
```
╭─────────────────────────╮
│ <p>char</p>             │
│ <p>table</p>            │
│                         │
├─────────────────────────┤
│ <p>char</p><p>table</p> │
╰─────────────────────────╯
```
<h2><code>trailingSlash</code></h2>
<ul>
	<li>type: <code>"compact" | "comfortable" | "spacious"</code></li>
	<li>default: <code>"comfortable"</code></li>
</ul>
<p>
	the style of trailing slashes to write on HTML void elements and foreign empty elements:
</p>
<ul>
	<li><code>"compact"</code> – write trailing slashes without a space before;</li>
	<li><code>"comfortable"</code> – write trailing slashes, and a space if and only if attributes are present;</li>
	<li><code>"spacious"</code> – write trailing slashes and a space.</li>
</ul>
<p>
	this setting only takes effect if HTML void elements are configured to be displayed with trailing slashes (via <code>htmlVoidTrailingSlash: true</code>) and/or foreign empty elements are configured to be displayed as self-closing (via <code>xmlEmptyElementsVoid: true</code>).
</p>

```tsx
// ../examples/settings/trailing-slash.tsx

import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const TrailingSlash: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ trailingSlash: "compact" },
			{ trailingSlash: "comfortable" },
			{ trailingSlash: "spacious" },
		]}>
			<>
				<br/>
				<img alt="" src="/fake.jpg" />
			</>
		</SettingDiff>
	);
};

export default TrailingSlash;
```
```
╭────────────────────────────────╮
│ <br/>                          │
│ <img alt="" src="/fake.jpg"/>  │
│                                │
├────────────────────────────────┤
│ <br/>                          │
│ <img alt="" src="/fake.jpg" /> │
│                                │
├────────────────────────────────┤
│ <br />                         │
│ <img alt="" src="/fake.jpg" /> │
│                                │
╰────────────────────────────────╯
```
<h2><code>xmlEmptyElementsVoid</code></h2>
<ul>
	<li>type: <code>boolean</code></li>
	<li>default: <code>true</code></li>
</ul>
<p>
	whether to display foreign empty elements (that is, elements with no children) as self-closing elements (<code>&lt;tag/&gt;</code>). if this is set to <code>false</code>, they will be written instead as immediately-closing elements (<code>&lt;tag&gt;&lt;/tag&gt;</code>). note that the two are equivalent for foreign elements. this setting has no effect on HTML elements.
</p>

```tsx
// ../examples/settings/xml-empty-elements-void.tsx

import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const XmlEmptyElementsVoid: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ indentationString: "    ", xmlEmptyElementsVoid: true },
			{ indentationString: "    ", xmlEmptyElementsVoid: false },
		]}>
			<svg>
				<rect x="0" y="0" width="10" height="10" />
			</svg>
		</SettingDiff>
	);
};

export default XmlEmptyElementsVoid;
```
```
╭──────────────────────────────────────────────────────╮
│ <svg>                                                │
│     <rect width="10" height="10" x="0" y="0" />      │
│ </svg>                                               │
│                                                      │
├──────────────────────────────────────────────────────┤
│ <svg>                                                │
│     <rect width="10" height="10" x="0" y="0"></rect> │
│ </svg>                                               │
│                                                      │
╰──────────────────────────────────────────────────────╯
```
<hr/>
<a href="10-render-functions.md">❮ previous: render functions</a> · <a href="../readme.md">home</a> · <a href="12-using-luxscript-without-jsx.md">next: using luxscript without JSX ❯</a>
