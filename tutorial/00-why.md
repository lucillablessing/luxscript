<h1>why?</h1>
<a href="../readme.md">home</a> · <a href="01-the-basics.md">next: the basics ❯</a>
<hr/>
<p>
	I made luxscript because I found that existing static site generators:
</p>
<ul>
	<li>
		have lots of features I don't need
	</li>
	<li>
		perform lots of bloat work I don't need
	</li>
	<li>
		<a href="https://www.reddit.com/r/ProgrammerHumor/comments/6s0wov/heaviest_objects_in_the_universe">make a <code>node_modules</code> folder heavier than a black hole</a>
	</li>
	<li>
		<a href="https://github.com/withastro/astro/issues/5662">can't even output pretty HTML, with all that!</a>
	</li>
</ul>
<p>
	in contrast, luxscript:
</p>
<ul>
	<li>
		just reads JSX and writes HTML
	</li>
	<li>
		<em>can</em> and does, by default, output pretty HTML, with correct indentation and everything; with many heuristics and optional explicit directives to control the exact output
	</li>
	<li>
		has zero dependencies!
	</li>
</ul>
<p>
	additionally:
</p>
<ul>
	<li>
		it has a core which is runtime-engine-agnostic. it just generates HTML strings; how you write them to files is up to you.
	</li>
	<li>
		it supports <code>async</code> out of the box, and doesn't suffer from <a href="https://journal.stuffwithstuff.com/2015/02/01/what-color-is-your-function">the function-coloring problem</a> – you can embed async components inside sync ones no problem, and async-ness doesn't cascade upwards.
	</li>
	<li>
		it doesn't use any global variables: all state is stored internally in <code>Renderer</code> class instances, letting you run as many of them as you want in parallel.
	</li>
	<li>
		its top-level module is available as both an aggregate import (<code>import * as Lux from "@lux/luxscript"</code>) and a default import (<code>import Lux from "@lux/luxscript"</code>).
	</li>
	<li>
		it tries its best to output valid HTML, while knowing only those details of the HTML spec that it needs, that aren't big, and that are unlikely to change often (mostly only the section “<a href="https://html.spec.whatwg.org/multipage/syntax.html#writing">Writing HTML documents</a>” from the WHATWG spec). for instance, luxscript knows the complete list of void elements or raw text elements, but not the complete list of HTML elements, HTML attributes, foreign elements, or named character references. this means luxscript may sometimes be unable to warn you about something being invalid HTML, but it shouldn't happen that you <em>get</em> invalid HTML from valid-looking source.
	</li>
	<li>
		it's written entirely in <a href="https://www.typescriptlang.org/tsconfig/#erasableSyntaxOnly">erasable TypeScript</a>, and <a href="https://effectivetypescript.com/2021/05/06/unsoundness">as sound as it can get</a> – no <code>any</code>, no type assertions, no type guards, no array mutation, and much, much more abstinence. it's a miracle I got it to work; I had to fight harsh battles against TypeScript about a dozen times, and several disfeatures of luxscript are the result of TypeScript limitations.
		<ul>
			<li>one thing I notably <em>didn't</em> end up doing is marking array and object types as <code>readonly</code> – <a href="https://github.com/Microsoft/TypeScript/issues/13347">it provides little type safety</a>, and makes things verbose and sometimes causes type conundrums. just <strong>don't mutate</strong> any objects luxscript provides, pretty please.</li>
		</ul>
	</li>
</ul>
<p>
	if you like those things, maybe give luxscript a try. worst case, you won't lose anything.
</p>
<hr/>
<a href="../readme.md">home</a> · <a href="01-the-basics.md">next: the basics ❯</a>
