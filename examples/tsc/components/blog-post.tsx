import Lux         from "luxscript";
import BasicLayout from "./basic-layout.tsx";
import Footnote    from "./footnote.tsx";
import Footnotes   from "./footnotes.tsx";

const BlogPost: Lux.Page = () => {
	return (
		<BasicLayout>
			<h1>I recently discovered luxscript, an awesome SSG</h1>
			<p _="=">
				I don't know how I could've gone for so long without
				knowing of the wonders of luxscript!<Footnote name="luxscript" />
			</p>
			<p _="=">
				It's the most minimal little thing ever, and yet
				it can do contexts<Footnote _=">" name="context" />
				and even custom traversers.<Footnote name="traverser" />
			</p>
			<Footnotes/>
		</BasicLayout>
	);
};

export default BlogPost;
