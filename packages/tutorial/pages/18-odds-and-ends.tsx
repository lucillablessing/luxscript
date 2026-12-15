import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter18: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="18">
			<h2>examples of luxscript in practice</h2>
			<p _="=">
				this tutorial is written in luxscript! don't believe me? just peek at the actual markdown files you're
				reading; they're all <Cf at="githubFlavoredMarkdown">GitHub Flavored Markdown</Cf> consisting of
				mostly HTML. you can find the source code in the <code>packages/tutorial</code> subdirectory of this
				repository; enjoy looking around to your heart's content. it's also an integration test at the same
				time, as a sanity check that luxscript doesn't break when I refactor something or add a new feature.
				sadly it isn't perfect as an integration test, since the limitations of GitHub Flavored Markdown as a
				sublanguage of HTML make it so there's only so many features of luxscript I can use; for instance, you
				won't find any <code>id</code>, <code>class</code>, or <code>style</code> attributes,
				<code _="<">&lt;Doctype/&gt;</code> or <code>&lt;Comment/&gt;</code> components, or
				<code _="<">&lt;style&gt;</code> or <code>&lt;script&gt;</code> elements.
			</p>
			<p _="=">
				beyond that, luxscript has only just been brought to life! I made it to make future projects with it,
				so examples will continue to spawn as I continue making new things that are just becoming possible
				thanks to luxscript. <b>YOU</b>, too, feel free to submit a pull request to add things here if you
				made something with luxscript! consider this a kind of “awesome luxscript” section.
			</p>
			<h2>repository structure</h2>
			<ul>
				<li _="~">
					<code>lux</code> contains the luxscript source code. most of it is inside a single file,
					<code _="<">lux/lux.ts</code>, for circular import reasons. <code>lux/index.ts</code> is the
					public API, the stuff you actually get when you import <code>from "@lux/luxscript"</code>. while
					luxscript is designed to be used in projects with JSX, luxscript <em>itself</em> is written in
					JSX-less TypeScript (in fact, <Cf _="~" at="erasable"><i>erasable</i></Cf> TypeScript).
				</li>
				<li _="=">
					<code>packages</code> contains related code that isn't directly part of luxscript:
					<Blank/>
					<ul>
						<li _="~">
							<code>packages/tutorial</code> is the source code of this tutorial.
						</li>
						<li _="~">
							<code>packages/whatwg</code> is the source code that generates the files in
							<code _="<">lux/generated</code>, which are pieces of HTML lore needed for luxscript to
							work properly, extracted from the WHATWG website's source code.
						</li>
					</ul>
				</li>
				<li _="~">
					<code>tests</code> contains the unit tests.
				</li>
				<li _="~">
					<code>tutorial</code> contains the Markdown files that comprise the tutorial you're reading right
					now, minus <code>readme.md</code>, which lives in the root directory.
				</li>
			</ul>
			<h2>how to do stuff with the repository</h2>
			<p _="=">
				all repository actions are defined in the <code>taskfile.yaml</code>, in the repository root. this is
				a build file for a tool called <Cf at="task">Task</Cf>, which is like a modern Make. you don't
				<em _="<">strictly</em> need Task to do any of these – you can just peek in the taskfile and do the
				commands in order – but having Task makes it a lot easier, so I recommend you install it. all of the
				taskfile's tasks are also mirrored in the <code>package.json</code> as actions invokable with
				<code _="<">npm run</code>, so that e.g. you can write <code>npm run tutorial</code> instead of
				<code _="<">task tutorial</code> and they both do the same thing.
			</p>
			<h3>how to build luxscript from source</h3>
			<p _="=">
				to (re)build luxscript, you'll need <Cf at="typescript">TypeScript</Cf> and a Node.js package manager
				such as <Cf at="npm">npm</Cf>.
			</p>
			<ol start={0}>
				<li _="~">
					clone the luxscript repository locally:
					<code _="<">
						git clone https://github.com/lucillablessing/luxscript luxscript && cd luxscript
					</code>.
				</li>
				<li _="~">run <code>npm install</code>.</li>
				<li _="~">run <code>tsc</code>, <code>task build</code>, or <code>npm run build</code>.</li>
			</ol>
			<p _="=">
				if all of the above succeeded, congratulations! the <code>*.js</code> and <code>*.d.ts</code> files
				are now up to date with any changes you made to the <code>*.ts</code> files. for future runs, you only
				need to re-run the last command.
			</p>
			<h3>how to run the tests</h3>
			<p _="=">
				to run the tests, you'll need TypeScript, a Node.js package manager, and also
				<Cf _="<" at="node">Node.js</Cf> itself.
			</p>
			<ol start={0}>
				<li _="~">
					run <code>npm --prefix ./tests install</code> to install the dependencies for the tests.
					(you only need to do this once.)
				</li>
				<li _="~">
					run <code>npm --prefix ./packages/tutorial install</code> to install the dependencies for the
					tutorial, which also doubles up as the integration test. (you only need to do this once.)
				</li>
				<li _="~">
					run <code>task test</code> or <code>npm run test</code>. alternatively, you can run
					<code _="<">task test-fast</code> or <code>npm run test-fast</code> to run only the unit tests,
					skipping the integration test; this is handy when writing new unit tests, as the integration test
					is quite a bit slower.
				</li>
			</ol>
			<h3>how to build the tutorial from source</h3>
			<p _="=">
				to build the tutorial, you'll likewise need TypeScript, a Node.js package manager, and Node.js.
			</p>
			<ol start={0}>
				<li _="~">
					run <code>npm --prefix ./packages/tutorial install</code> to install dependencies.
					(you only need to do this once.)
				</li>
				<li _="~">run <code>task tutorial</code> or <code>npm run tutorial</code>.</li>
			</ol>
			<h3>how to refresh the data from WHATWG</h3>
			<p _="=">
				you'll need TypeScript, a Node.js package manager, and Node.js.
			</p>
			<ol start={0}>
				<li _="~">
					run <code>npm --prefix ./packages/whatwg install</code> (once).
				</li>
				<li _="~">
					run <code>task whatwg</code> or <code>npm run whatwg</code> to check if the data is up to date.
					this check can succeed, saying it's up to date or outdated, or it can fail, for instance if WHATWG
					decides to change the format of the place the script pulls the data from.
					a variant is <code>task whatwg-update</code> or <code>npm run whatwg-update</code>, which not only
					checks if the data is outdated, but also overwrites the files in <code>lux/generated</code> with
					new data in that case.
				</li>
			</ol>
			<h2>what luxscript can all be</h2>
			<p _="=">
				I originally made luxscript as a static site generator, but over the process of making it I reälized
				it can be quite a few other things:
			</p>
			<ul>
				<li _="=">
					a macro system. luxscript components are just macros, and in text mode you can just arbitrarily
					compose these macros. with luxscript, you could make a macro expansion language without needing to
					implement a parser first; just delegate the parsing to JSX.
				</li>
				<li _="=">
					an ANSI style processor. imagine components like <code>&lt;Blue/&gt;</code> that just surround a
					string with the correct ANSI escape codes, maybe even surrounded by an all-encompassing
					<code _="<">&lt;Ansi/&gt;</code> component that goes over them one more time and collapses
					sequences of escape codes to their shortest possible form. I find it perplexing that in the era of
					cascading styles, styling things in the terminal is still so low-level and toggle-based rather
					than stack-based.
				</li>
				<li _="=">
					an extension to SVG, much like what <Cf at="sass">Sass</Cf> is for CSS. imagine a quasi-superset
					of SVG in which you can define mathematical constants via expressions like
					<code _="<">Math.cos(2 * Math.PI / 5)</code> instead of having to precalculate them and write
					them in your code as decimals.
				</li>
				<li _="=">
					a domain-specific language for HTML modifications in browser code. as I mention in passing at the
					end of <Cf chapter="10">chapter 10</Cf>, with a custom traverser that assembles real
					<code _="<">HTMLElement</code> nodes from a luxscript node tree, you can write browser code for
					updating HTML by specifying the desired HTML declaratively, rather than with manual
					<code _="<">document.createElement()</code>, <code>.append()</code>, and
					<code _="<">.setAttribute()</code> calls that
					<Cf _="<" at="appendChildNotFluent">don't even compose very well as methods</Cf>. “porting”
					luxscript to browsers wouldn't be a trivial undertaking, though; but it could be a sensible
					alternative to a full-blown web framework!
				</li>
				<li _="=">
					a literate programming tool. when writing <Cf chapter="15">chapter 15</Cf> of this
					documentation, I noticed that the last sequence of code snippets one after another was kind of
					empty and hard to follow without any explanations in between, so I added some, only to realize
					that I'd just written literate code. feel free to peek around the source code of that chapter,
					and get inspired!
				</li>
			</ul>
			<h2>future wishlist</h2>
			<p _="=">
				the following features and goodies didn't make it into the first luxscript release, but I might like
				to get back to them sometime:
			</p>
			<ul>
				<li _="~">
					a “debug” renderer, designed for printing to the terminal instead of to files, complete with
					syntax highlighting for the different node types, and also showing virtual nodes (function
					components) to aid debugging.
				</li>
				<li _="~">
					a public API for the intermediate step between traversing and rendering; currently the
					intermediate representation as an array of tokens is internal.
				</li>
				<li _="~">
					a way to register well-typed custom node types. this would be way easier than manually “peeking”
					into the tag name and props of virtual nodes similar to how the
					<Cf _="<" chapter="15">footnote-ordering example from chapter 15</Cf> did, while also not
					requiring a completely custom traverser that copies most of the logic of the built-in one. it
					would make several potential use-cases a lot easier to implement, but the feature idea came a bit
					late in development for me to add it now, and I haven't figured out any details either.
				</li>
				<li _="~">
					better and prettier error messages! currently the error messages are alright, but a lot of the
					call stack is clobbered by luxscript itself, so it can be hard to figure out where an error
					exactly happened.
				</li>
				<li _="~">
					some way to set up named slots, like in web components.
				</li>
				<li _="~">
					getting some kind of linter going.
				</li>
				<li _="~">
					luxscript itself as a literate program?
				</li>
			</ul>
			<h2>name</h2>
			<p _="=">
				the “lux” in “luxscript” can be stylized as LuX (like TeX) and pronounced either [ɫʌks] (if you're a
				normal person) or [luks] (if you're me).
			</p>
			<p _="=">
				luxscript can also be <em>called</em> lux (or LuX, etc.), though that probably makes it too non-unique
				to be useful. “luxscript” and “lux” were originally planned to refer to two different things (lux was
				going to be a whole custom <em>language</em> that compiles to HTML), but the schism never ended up
				happening, so now they both mean the same thing. the npm package is called luxscript because lux was
				taken, and that's probably for the better.
			</p>
			<p _="=">
				LuX stands for <b>Lu</b>ci <b>X</b>ML or <b>Lu</b>ci JS<b>X</b>, whichever you prefer. (what
				<em _="<">does</em> the X in JSX stand for? is it <b>X</b>ML or syntax e<b>X</b>tension? or is it just
				the mysterious kryptonite letter that says your JS developed alien superpowers? I haven't the
				faintest.)
			</p>
			<h2>contributing, license</h2>
			<p _="=">
				luxscript is <Cf at="unlicense">Unlicensed</Cf>, meaning its code is in the public domain. do keep
				that in mind if you'd like to contribute and this kind of extreme freedom deters you. for now,
				luxscript is written entirely by one human, but that's open to change.
			</p>
			<p _="=">
				about that! if you'd like to contribute, you are most welcome! submitting an issue or a bug report is
				highly appreciated even if you don't know how to implement the feature or fix the bug yourself.
			</p>
			<p _="=">
				if you <em>do</em> can and want to write code, that's grand too!
			</p>
			<ol start={0}>
				<li _="~">
					start by <Cf at="fork">forking</Cf> the repository from GitHub.
				</li>
				<li _="~">
					the next step depends on whether or not you use <Cf at="jujutsu">Jujutsu</Cf>, an alternative
					version control system to Git. if you do, good news: luxscript is actually a Jujutsu repository!
					download it as one and make your changes, and push them back to GitHub under a new bookmark name
					distinct from <code>main</code>; then you can <Cf at="pullRequest">make a pull request</Cf>. if
					you don't use Jujutsu, also good news: Jujutsu is fully compatible with Git, so you can just treat
					luxscript as if it were a Git repository. make the changes on a custom branch, and then make a
					pull request from there.
				</li>
			</ol>
			<p _="=">
				luxscript is a tiny project, and we don't even have a linter or formatter, so code style is sort of an
				informal thing; don't fret about it too much. just stick to what you know is good practice. if you
				make a new feature, add tests for it, and update the documentation to mention it. if you fix a bug,
				add tests that confirm the bug is fixed. if you make changes to the tutorial, make sure to rebuild the
				Markdown files by running <code>task tutorial</code> and the integration test snapshot by running
				<code _="<">task test-snapshot</code>.
			</p>
		</ChapterLayout>
	);
};

export default Chapter18;
