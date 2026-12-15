import Lux             from "@lux/luxscript";
import { BasicLayout } from "./basic-layout.tsx";
import Footnote        from "./footnote.tsx";
import Footnotes       from "./footnotes.tsx";

const BlogPost: Lux.Page = () => {
	return (
		<BasicLayout>
			<h1>I recently made luxscript, a silly SSG</h1>
			<p _="=">
				I spent the majority of 2026 working on a single project, a
				silly little SSG I call luxscript.<Footnote name="luxscript" />
			</p>
			<p _="=">
				I wanted to ensure it has all the features I'd need to make a
				personal website with it, so it can do things like
				contexts<Footnote name="context" /> and even custom
				traversers.<Footnote name="traverser" />
			</p>
			<Footnotes namely={footnotes} />
		</BasicLayout>
	);
};

const footnotes: Record<string, string> = {
	"context": (
		"yes, luxscript really supports React-style context! " +
		"in fact, I used it to make this example!"
	),
	"luxscript": (
		"it calls itself “the minimal SSG”. is it really one? " +
		"I have no clue."
	),
	"traverser": (
		"just like the one I'm using to automatically determine " +
		"the order of footnotes in this post! how meta!"
	),
} as const;

export default BlogPost;
