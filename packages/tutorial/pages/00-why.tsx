import Lux           from "@lux/luxscript";
import Blank         from "../components/blank.tsx";
import Cf            from "../components/cf.tsx";
import ChapterLayout from "../layouts/chapter-layout.tsx";



const Chapter00: Lux.Page = () => {
	return (
		<ChapterLayout here={import.meta.filename} chapter="00">
			<p _="=">
				I made luxscript because I found that existing static site generators:
			</p>
			<ul>
				<li _="=">
					have lots of features I don't need
				</li>
				<li _="=">
					perform lots of bloat work I don't need
				</li>
				<li _="=">
					<Cf _="~" at="nodeModules">
						make a <code>node_modules</code> folder heavier than a black hole
					</Cf>
				</li>
				<li _="=">
					<Cf _="~" at="uglyAstro">
						can't even output pretty HTML, with all that!
					</Cf>
				</li>
			</ul>
			<p _="=">
				in contrast, luxscript:
			</p>
			<ul>
				<li _="=">
					just reads JSX and writes HTML
				</li>
				<li _="=">
					<em>can</em> and does, by default, output pretty HTML, with correct indentation and everything;
					with many heuristics and optional explicit directives to control the exact output
				</li>
				<li _="=">
					has zero dependencies!
				</li>
			</ul>
			<p _="=">
				additionally:
			</p>
			<ul>
				<li _="=">
					it has a core which is runtime-engine-agnostic. it just generates HTML strings; how you write them
					to files is up to you.
				</li>
				<li _="=">
					it supports <code>async</code> out of the box, and doesn't suffer from
					<Cf _="<" at="functionColors">the function-coloring problem</Cf> – you can embed async components
					inside sync ones no problem, and async-ness doesn't cascade upwards.
				</li>
				<li _="=">
					it doesn't use any global variables: all state is stored internally in <code>Renderer</code> class
					instances, letting you run as many of them as you want in parallel.
				</li>
				<li _="=">
					its top-level module is available as both an aggregate import
					(<code>import * as Lux from "@lux/luxscript"</code>) and a default import
					(<code>import Lux from "@lux/luxscript"</code>).
				</li>
				<li _="=">
					it tries its best to output valid HTML, while knowing only those details of the HTML spec that it
					needs, that aren't big, and that are unlikely to change often (mostly only the section
					“<Cf at="writingHtml">Writing HTML documents</Cf>” from the WHATWG spec). for instance, luxscript
					knows the complete list of void elements or raw text elements, but not the complete list of HTML
					elements, HTML attributes, foreign elements, or named character references. this means luxscript
					may sometimes be unable to warn you about something being invalid HTML, but it shouldn't happen
					that you <em>get</em> invalid HTML from valid-looking source.
				</li>
				<li _="=">
					it's written entirely in <Cf at="erasable">erasable TypeScript</Cf>, and
					<Cf _="<" at="unsoundness">as sound as it can get</Cf> – no <code>any</code>, no type assertions,
					no type guards, no array mutation, and much, much more abstinence. it's a miracle I got it to
					work; I had to fight harsh battles against TypeScript about a dozen times, and several disfeatures
					of luxscript are the result of TypeScript limitations.
					<Blank/>
					<ul>
						<li _="~">
							one thing I notably <em>didn't</em> end up doing is marking array and object types
							as <code>readonly</code> – <Cf at="readonly">it provides little type safety</Cf>, and
							makes things verbose and sometimes causes type conundrums. just
							<strong _="<">don't mutate</strong> any objects luxscript provides, pretty please.
						</li>
					</ul>
				</li>
			</ul>
			<p _="=">
				if you like those things, maybe give luxscript a try. worst case, you won't lose anything.
			</p>
		</ChapterLayout>
	);
};

export default Chapter00;
