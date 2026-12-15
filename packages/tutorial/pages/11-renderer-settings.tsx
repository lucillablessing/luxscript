import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import DualCodeBlock from "../components/dual-code-block.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter11: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="11">
			<p _="=">
				the second argument of every function in the <code>Renderer</code> module is a
				<em _="<">renderer settings</em> object. it allows you to globally control the visual output of your
				HTML. skipping any options will set those options to their default values, and not specifying this
				argument at all or passing <code>undefined</code> will set all options to their defaults. the valid
				keys of this settings object are described below.
			</p>
			<h2 _="~"><code>additionalEscapes</code></h2>
			<ul>
				<li _="~">type: <code>Record&lt;string, string&gt;</code></li>
				<li _="~">default: <code>&lbrace;&rbrace;</code></li>
			</ul>
			<p _="=">
				<code>additionalEscapes</code> is a plain JavaScript object whose keys must be nonempty strings and
				whose values are
				<Cf _="<" at="characterReferences">well-formed HTML character references</Cf>, which, if they're
				decimal or hexadecimal character references, must really encode the corresponding strings. (note that
				the keys <em>aren't</em> required to be single Unicode characters, as some character references do in
				fact encode graphemes consisting of multiple Unicode code points.) if any key-value pair doesn't
				satisfy these restrictions, luxscript will point it out and error. beware that, if a character
				reference is <em>named</em> (like <code>{"&amp;lt;"}</code>; not decimal like
				<code _="<">{"&amp;#60;"}</code> nor hexadecimal like <code>{"&amp;#x3c;"}</code>), then
				<strong _="<">luxscript doesn't check if it really encodes the replaced Unicode character</strong>.
				this is because the list of HTML5 named character references is too big for luxscript to depend on.
			</p>
			<p _="=">
				whenever luxscript emits text, it will replace any Unicode characters specified as a key in
				<code _="<">additionalEscapes</code> with the corresponding HTML character reference. this setting
				exists mostly because JSX itself resolves character references for things like
				<code _="<">{"&amp;nbsp;"}</code>, and if you'd rather include the references verbatim in your output
				HTML instead of the literal characters, you'd need to doubly escape them, which is ugly. since this
				setting was added to solve a JSX-specific problem, you likely won't need it if
				<Cf _="<" chapter="12">you're not using JSX</Cf>.
			</p>
			<p _="=">
				the entries of <code>additionalEscapes</code> apply to the escaping of both text and attributes.
				currently, customizing the escaping in text and attributes separately from one another is not
				supported. also, it's not possible to disable the default escaping of <code>&lt;</code> in text and
				<code _="<">&quot;</code> in attributes. they and <code>&amp;</code> are always escaped, regardless
				of the value of this setting.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/additional-escapes.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>allCapsDoctype</code></h2>
			<ul>
				<li _="~">type: <code>boolean</code></li>
				<li _="~">default: <code>true</code></li>
			</ul>
			<p _="=">
				this setting controls if the “doctype” part of a doctype declaration is emitted in all-caps
				(<code>&lt;!DOCTYPE&gt;</code>) or all-lowercase (<code>&lt;!doctype&gt;</code>). (the casing of the
				“html” part is controlled by the <code>&lt;Doctype/&gt;</code> component itself:
				<code _="<">&lt;Doctype is="HTML" /&gt;</code> renders <code>&lt;!DOCTYPE HTML&gt;</code>, and so on.)
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/all-caps-doctype.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>documentMode</code></h2>
			<ul>
				<li _="~">type: <code>"html" | "text"</code></li>
				<li _="~">default: <code>"html"</code></li>
			</ul>
			<p _="=">
				whether the top-level “document mode” is “HTML-like” or “text-like”. by default, luxscript assumes it
				needs to generate HTML, but you can also use luxscript as a pure templating engine that just generates
				raw text exclusively from function components. in “text mode”, several HTML-specific kinds of nodes
				are banned (and luxscript will error if it encounters them), namely HTML elements, HTML comments, and
				doctype declarations. moreover, no HTML escaping takes place, and the
				<code _="<">additionalEscapes</code> setting has no effect.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/document-mode.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>finalNewline</code></h2>
			<ul>
				<li _="~">type: <code>boolean</code></li>
				<li _="~">default: <code>true</code></li>
			</ul>
			<p _="=">
				whether to output an additional newline at the end of the file.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/final-newline.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>htmlVoidTrailingSlash</code></h2>
			<ul>
				<li _="~">type: <code>boolean</code></li>
				<li _="~">default: <code>true</code></li>
			</ul>
			<p _="=">
				whether to write trailing slashes on HTML void elements. this setting has no effect on foreign empty
				elements; those will always have a trailing slash if they're written as self-closing.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/html-void-trailing-slash.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>indentationString</code></h2>
			<ul>
				<li _="~">type: <code>string</code></li>
				<li _="~">default: <code>"\t"</code> (a single horizontal tab character)</li>
			</ul>
			<p _="=">
				the string to use for indentation. an indentation level of <var>n</var> will be emitted as
				<var _="<">n</var> repetitions of this string. luxscript ensures that this string matches the regex
				<code _="<">/^(?:\x20*|\t)$/</code> (that is, exactly one horizontal tab or any number of spaces), and
				will error if it doesn't. you can set it to <code>""</code> (an empty string), especially when paired
				together with <code>newlineString</code>, to make minified HTML output.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/indentation-string.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>indentHtmlTag</code></h2>
			<ul>
				<li _="~">type: <code>boolean</code></li>
				<li _="~">default: <code>true</code></li>
			</ul>
			<p _="=">
				whether to also increase the indentation level around the <code>&lt;html&gt;</code> tag. if this is
				set to <code>false</code>, then <code>&lt;html&gt;</code> will be special-cased in that its
				indentation level will <em>not</em> increase. this setting is provided because the practice of keeping
				<code _="<">&lt;html&gt;</code> unindented is common in handwritten HTML.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/indent-html-tag.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>newlineString</code></h2>
			<ul>
				<li _="~">type: <code>string</code></li>
				<li _="~">default: <code>"\n"</code> (a single line feed character)</li>
			</ul>
			<p _="=">
				the string to use to separate lines. much like <code>indentationString</code>, luxscript ensures that
				it's a valid “newline-like” string: it must match the regex <code>/^\r?\n?$/</code>, meaning it must
				be the empty string, a CR, an LF, or a CRLF sequence. you can set it to <code>""</code>, especially
				together with <code>indentationString</code>, for minified output.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/newline-string.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>trailingSlash</code></h2>
			<ul>
				<li _="~">type: <code>"compact" | "comfortable" | "spacious"</code></li>
				<li _="~">default: <code>"comfortable"</code></li>
			</ul>
			<p _="=">
				the style of trailing slashes to write on HTML void elements and foreign empty elements:
			</p>
			<ul>
				<li _="~">
					<code>"compact"</code> – write trailing slashes without a space before;
				</li>
				<li _="~">
					<code>"comfortable"</code> – write trailing slashes, and a space if and only if attributes are
					present;
				</li>
				<li _="~">
					<code>"spacious"</code> – write trailing slashes and a space.
				</li>
			</ul>
			<p _="=">
				this setting only takes effect if HTML void elements are configured to be displayed with trailing
				slashes (via <code>htmlVoidTrailingSlash: true</code>) and/or foreign empty elements are configured to
				be displayed as self-closing (via <code>xmlEmptyElementsVoid: true</code>).
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/trailing-slash.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
			<h2 _="~"><code>xmlEmptyElementsVoid</code></h2>
			<ul>
				<li _="~">type: <code>boolean</code></li>
				<li _="~">default: <code>true</code></li>
			</ul>
			<p _="=">
				whether to display foreign empty elements (that is, elements with no children) as self-closing
				elements (<code>&lt;tag/&gt;</code>). if this is set to <code>false</code>, they will be written
				instead as immediately-closing elements (<code>&lt;tag&gt;&lt;/tag&gt;</code>). note that the two are
				equivalent for foreign elements. this setting has no effect on HTML elements.
			</p>
			<Blank/>
			<DualCodeBlock
				file="../examples/settings/xml-empty-elements-void.tsx"
				first="tsx"
				then={undefined}
				showPath
			/>
		</ChapterLayout>
	);
};

export default Chapter11;
