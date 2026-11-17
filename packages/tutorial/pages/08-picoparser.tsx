import Lux             from "luxscript";
import Blank           from "../components/blank.tsx";
import Cf              from "../components/cf.tsx";
import CodeBlock       from "../components/code-block.tsx";
import DualCodeBlock   from "../components/dual-code-block.tsx";
import ChapterLayout   from "../layouts/chapter-layout.tsx";



const Chapter08: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="08">
			<p _="=">
				the Picoparser is a feature of luxscript that allows you to inject <em>string</em> snippets of
				X(HT)ML into the luxscript node tree in a <em>safe</em> way. this is useful, for instance, if you're
				building something like a dictionary site and taking the data from a JSON or TOML file, and you want
				to be able to include safe luxscript markup in such files. this is <em>not</em> the injection of raw
				HTML; it supports XML tags with arbitrary names, not just HTML element names, and it will properly
				error on invalid markup and everything. <Cf chapter="09">luxscript also lets you, separately,
				inject raw HTML</Cf>.
			</p>
			<p _="=">
				to initialize the Picoparser, call <code>from</code>, the sole function of the
				<code _="<">Picoparser</code> module, with a plain JavaScript object as its only argument. its keys
				are the names of to-be-called components as they appear in the to-be-parsed string, and its values
				are the actual corresponding components that should be called. since the parsed string can pass
				whatever combination of props to its components, you may only provide components that are capable of
				taking whatever prop object of strings and working with that; in other words, a
				<code _="<">Lux.Component&lt;P&gt;</code> where <code>P</code> is either
				<code _="<">&lbrace;&rbrace;</code> or <code>Record&lt;string, string&gt;</code>. (any component
				annotated as a bare <code>Lux.Component</code> is, by default, a
				<code _="<">Lux.Component&lt;&lbrace;&rbrace;&gt;</code>, so that also works.)
			</p>
			<p _="=">
				the result of <code>Picoparser.from</code> is a function, usually assigned to a variable
				<code _="<">parse</code>, which you can call with a string to parse it and get a promise, which
				resolves to the parsed luxscript subtree if parsing is successful and rejects otherwise. again,
				declare components using the Picoparser as <code>async</code> and <code>await</code> this subtree if
				you're planning to process it further. (if you just want to put it inside a JSX expression, promises
				are supported there out of the box, so you don't need to await them manually in that case.)
			</p>
			<p _="=">
				if you're working with a Picoparser from multiple sources, consider creating a helper component that
				handles the binding to the Picoparser, especially if the list of available components is constant
				throughout your whole project. that way, you can declare only the glue component as async, since
				components don't suffer from the function-coloring problem. see the last section of this chapter for
				an example.
			</p>
			<h2>Picoparser syntax</h2>
			<p _="=">
				the Picoparser supports a very small subset of XML syntax, with a few convenience extensions.
				Picoparser grammar is rather strict, and the Picoparser will error on any parse failure rather than
				attempting to correct the error.
			</p>
			<p _="=">
				the following is permitted inside Picoparser input:
			</p>
			<ul>
				<li _="=">
					<i>raw text</i>, which can contain any character except <code>&lt;</code> followed by what looks
					like a starting or ending tag, and only recognizes the character references
					<code _="<">{"&amp;lt;"}</code> and <code>{"&amp;amp;"}</code>.
					<Blank/>
					<ul>
						<li _="=">
							unlike XML, the Picoparser allows raw text on the top level: a snippet like
							<code _="<">this &lt;em&gt;is&lt;/em&gt; valid</code> is valid.
						</li>
						<li _="=">
							<code>&lt;</code> <em>is</em> allowed if followed by anything that doesn't make it look
							like a starting or ending tag (specifically, anything that isn't one of: an ASCII letter
							or underscore, <code>/</code> followed by an ASCII letter or underscore, or
							<code _="<">&gt;</code>). in those cases, it represents itself, and needn't be escaped
							as <code>{"&amp;lt;"}</code>.
						</li>
						<li _="=">
							<code>&lt;</code> is <em>not</em> allowed as the final character. escape it as
							<code _="<">{"&amp;lt;"}</code> in that case.
						</li>
					</ul>
				</li>
				<li _="=">
					<i>elements</i>, which always consist either of a start tag, optional contents, and an end tag,
					or else only of a void tag. a start tag consists of <code>&lt;</code>, then a <i>tag name</i>,
					then <code>&gt;</code>; an end tag starts with <code>&lt;/</code> instead of <code>&lt;</code>;
					a void tag ends with <code>/&gt;</code> instead of <code>&gt;</code>.
					<Blank/>
					<ul>
						<li _="=">
							unlike in XML, an empty tag name is permitted. the empty start tag is
							<code _="<">&lt;&gt;</code>; the empty end tag is <code>&lt;/&gt;</code>.
							there is no empty void tag.
						</li>
						<li _="=">
							non-empty tag names must start with an ASCII letter or underscore, and must continue
							with ASCII letters, ASCII digits, underscores, or hyphens.
						</li>
						<li _="=">
							like HTML, a space between the starting <code>&lt;</code> or <code>&lt;/</code> and the
							(non-empty) tag name is not allowed. however, a space <em>after</em> the tag name
							<em _="<">is</em> allowed.
						</li>
						<li _="=">
							the tag names of the start tag and end tag must either match exactly, or at least one of
							them must be the empty tag. if both are the empty tag, a <code>Fragment</code> node will
							be created; if exactly one is the empty tag, it's considered to be an elision of the
							matching tag name. for instance, <code>&lt;em&gt;hi!&lt;/em&gt;</code> can be written
							<code _="<">&lt;em&gt;hi!&lt;/&gt;</code>.
						</li>
					</ul>
				</li>
				<li _="=">
					<i>attributes</i> on starting or void tags of elements, which are always either boolean,
					consisting of just the attribute name, or “full”, consisting of an attribute name, an
					<code _="<">=</code> character, and a double-quoted string, in that order.
					<Blank/>
					<ul>
						<li _="=">
							attribute names must be non-empty, and must start with an ASCII letter or underscore and
							continue with ASCII letters, ASCII digits, underscores, or hyphens.
						</li>
						<li _="=">
							no space is permitted before or after the <code>=</code> sign. a space <em _=">">is</em>
							permitted after both boolean and “full” attributes, and is in fact necessary
							<em _="<">between</em> attributes.
						</li>
						<li _="=">
							attribute values must be enclosed in double quotes, and may consist of any character
							other than <code>"</code>. they only recognize the character references
							<code _="<">{"&amp;quot;"}</code> and <code>{"&amp;amp;"}</code>.
						</li>
						<li _="=">
							boolean attributes become empty-string-valued attributes in the host component. full
							attributes, of course, become string-valued. since directive resolution happens when
							luxscript “runs” components, it's possible to set directives (at least ones that support
							string values) in Picoparser input.
						</li>
					</ul>
				</li>
			</ul>
			<h2 _="~">the <code>forward</code> function</h2>
			<p _="=">
				because of a limitation of TypeScript, only function components are allowed in the argument to
				<code _="<">Picoparser.from</code>; the values cannot be simple strings (tag names like
				<code _="<">"a"</code> or <code>"ul"</code>). however, an easy workaround is to use a function called
				<code _="<">forward</code>, which is designed to help build simple wrappers around basic HTML
				elements, which optionally do some transformations on the attributes, without all the typical
				ceremony. a simple wrapper is constructed like so:
			</p>
			<Blank/>
			<CodeBlock language="ts">
				{'const a: Lux.Component = (_, lux) => $("a", ...forward(lux));'}
			</CodeBlock>
			<p _="=">
				where <code>$</code> is the element factory (<Cf chapter="12">more on it below</Cf>), imported by
				name from the luxscript module, that is, via
				<code _="<">import &lbrace; $ &rbrace; from "luxscript"</code>. the above basically means the same as
			</p>
			<Blank/>
			<CodeBlock language="tsx">
				{'const a: Lux.Component = (_, lux) => <a {...lux.props} {...lux.directives}>{lux.children}</a>;'}
			</CodeBlock>
			<p _="=">
				except with less boilerplate for if you do this tens of times.
			</p>
			<p _="=">
				you can also pass an optional second argument to <code>forward</code>, which is a “transformation
				pipe” (of type <code>Lux.ForwardPipe</code>) that transforms the element's props, directives, and
				children. it accepts them as three arguments in that order and returns a triple of them in the same
				order. this way you can make wrappers that also, for instance, always apply the
				<code _="<">_="$"</code> directive on a <code>&lt;br/&gt;</code> element, giving you an alternative
				way to write the paragraph from the layout sigils example.
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/dollar-br.tsx" first="tsx" then="html" showPath />
			<h2>Picoparser example</h2>
			<p _="=">
				here's a minimal worked example of using the Picoparser in a real project. let's say you have a
				personal website where you want to generate a project portfolio based on a JSON file, where some
				string entries should be allowed to contain markup that you want to inject safely.
			</p>
			<p _="=">
				first, here's how you could implement a reusable <code>&lt;Picoparsed/&gt;</code> component. (the
				implementation may vary greatly depending on your needs, but this is a sensible starting point.)
			</p>
			<Blank/>
			<CodeBlock file="../components/picoparsed.tsx" language="tsx" showPath />
			<p _="=">
				now, you can use it in your project portfolio as follows:
			</p>
			<Blank/>
			<DualCodeBlock file="../examples/projects-page.tsx" first="tsx" then="html" showPath />
		</ChapterLayout>
	);
};

export default Chapter08;
