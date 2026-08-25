# renderer settings

the second argument of every function in the `Renderer` module is a *renderer settings* object. it allows you to globally control the visual output of your HTML. skipping any options will set those options to their default values, and not specifying this argument at all or passing `undefined` will set all options to their defaults. the valid keys of this settings object are described below.


## `additionalEscapes`

* type: `Record<string, string>`
* default: `{}`

`additionalEscapes` is a plain JavaScript object whose keys must be single Unicode characters and whose values are [well-formed HTML character references](https://developer.mozilla.org/en-US/docs/Glossary/Character_reference) that really encode the corresponding Unicode characters (if they're decimal or hexadecimal character references). if any key-value pair doesn't satisfy these restrictions, luxscript will error. beware that, if the character reference is named (like `&lt;`, not decimal like `&#60;` nor hexadecimal like `&#x3c;`), **luxscript doesn't check if it really encodes the replaced Unicode character.**

whenever luxscript emits text, it will replace any Unicode characters specified as a key in `additionalEscapes` with the corresponding HTML character reference. this setting exists because JSX itself resolves character references, which means you'd need to doubly escape them to include them verbatim in your HTML. you probably won't need it if [you're not using JSX](./13-using-luxscript-without-jsx.md).

note that luxscript handles the escaping of `&` “smartly”: if it's part of a valid character reference, it will be left intact; otherwise, it will be escaped to `&amp;`. this makes the encoding idempotent, and is generally a much more useful option than always encoding `&`. (note also that `&` will *always* be escaped (in this special, “smart” way), despite not being present in the default value for `additionalEscapes`. similarly, `<` will always be escaped in HTML text to `&lt;`, and `"` will always be escaped in attributes to `&quot;`, despite not being present in the default value.)


## `allCapsDoctype`

* type: `boolean`
* default: `false`

this setting controls if the doctype declaration is emitted in all-caps (`<!DOCTYPE>`) or all-lowercase (`<!doctype>`). (the casing of `html` is controlled by the `Doctype` component itself: `<Doctype is="HTML" />` renders `<!doctype HTML>`, and so on.)


## `contextSwitchElements`

* type: `Record<string, "html" | "xml">`
* default: `{ "math": "xml", "svg": "xml" }`

this setting defines elements that act like a “barrier” for whether we're writing HTML or XML. these two are distinguished in luxscript because HTML and XML have different parsing rules (HTML has the concept of void elements, whereas in XML `<tag/>` is always equivalent to `<tag></tag>`). this setting exists because it's possible to nest XML documents inside an HTML document inline, for example with the `<svg>` or `<math>` elements. in order to have luxscript switch to XML serializing rules whenever it's inside an `<svg>` or `<math>`, you can set `contextSwitchElements` to `{ "svg": "xml", "math": "xml" }` (which is in fact the default value).

more advanced behaviors are not included by default. for instance, an example of an *HTML* “barrier” that switches back into HTML mode from an XML document is the `<foreignObject>` element inside SVG. you could add it by specifying `{ "foreignObject": "html" }` in your settings.

being an object rather than a primitive, changing this setting *merges* with the default value, instead of *overwriting* it.


## `documentType`

* type: `"html" | "xml"`
* default: `"html"`

whether the top-level document mode is HTML or XML. if you want to generate standalone SVG files, for instance, you could change this setting.

note that this setting has nothing to do with, and does not affect, `<!doctype>` declarations.


## `finalNewline`

* type: `boolean`
* default: `true`

whether to output an additional newline at the end of the file.


## `htmlVoidElements`

* type: `Record<string, true>`
* default: `{ "br": true, "hr": true, "img": true, "input": true, "link": true, "meta": true }`

you already know this setting; it controls which elements are considered void in HTML mode. luxscript knows the top six by default, and this setting exists so you can tell luxscript about the rarer ones.

this setting has no effect in XML mode, and XML elements **should not** be specified in it.

if you're writing inline SVG, you might notice the default output of elements like `circle` looks like `<circle></circle>`. this is valid SVG, if not visually pleasing, but if you're finding yourself wanting to change this to `<circle/>`, **don't** do so by adding `"circle": true` to `htmlVoidElements` (even though it would work)! `<circle/>` is **not an HTML void element**; it's an XML element. the reason why luxscript doesn't generate the obvious output here isn't because it doesn't know that “`<circle/>` is a void element” (it isn't), but because it doesn't know that an `<svg>` element starts a nested XML document. the proper way to achieve what you want in this case is to add `{ "svg": "xml" }` to the `contextSwitchElements` setting and to ensure that the `xmlEmptyElementsVoid` setting is not set to `false`.

being an object rather than a primitive, changing this setting *merges* with the default value, instead of *overwriting* it.


## `htmlVoidTrailingSlash`

* type: `boolean`
* default: `true`

whether to write trailing slashes on HTML void elements. this setting has no effect in XML mode.


## `indentationString`

* type: `string`
* default: `"\t"` (a single horizontal tab character)

the string to use for indentation. an indentation level of <var>n</var> will be emitted as <var>n</var> repetitions of this string. luxscript ensures that this string consists entirely of space and horizontal tab characters, and will error if it doesn't. you can set it to `""` (an empty string), especially together with `newlineString`, to make minified HTML output.


## `indentHtmlTag`

* type: `boolean`
* default: `true`

whether to also increase the indentation level around the `<html>` tag. if this is set to `false`, `<html>` will be special-cased in that it *won't* increase the indentation level.


## `newlineString`

* type: `string`
* default: `"\n"` (a single line feed character)

the string to use as a newline. much like `indentationString`, luxscript ensures that this string consists entirely of line feed and carriage return characters, and errors otherwise. you can set it to `"\r\n"` if you want to emit CRLF newlines, or `""`, especially together with `indentationString`, for minified output.


## `trailingSlash`

* type: `"compact" | "comfortable" | "spacious"`
* default: `"comfortable"`

the style of trailing slashes to write on HTML and XML void elements:

* `"compact"` – write trailing slashes without a space before: `<img/>`, `<img alt=""/>`.
* `"comfortable"` – write trailing slashes, and a space if attributes are present: `<img/>`, `<img alt="" />`.
* `"spacious"` – write trailing slashes and a space: `<img />`, `<img alt="" />`.

this setting only takes effect if HTML void elements are configured to be displayed with trailing slashes (via `htmlVoidTrailingSlash: true`) and/or XML void elements are configured to be displayed as such (via `xmlEmptyElementsVoid: true`).


## `xmlEmptyElementsVoid`

* type: `boolean`
* default: `true`

whether to display XML void elements (that is, elements without children in XML mode) as self-closing elements (`<tag/>`). if this is set to `false`, they will be written as immediately-closing elements (`<tag></tag>`) instead. note that the two are equivalent in XML. this setting has no effect in HTML mode.
