import Lux                       from "luxscript";
import FootnoteOrderContextLayer from "../context/footnote-order-context.ts";
import FootnoteTraverser         from "../traverser/footnote-traverser.ts";
import BlogPost                  from "./blog-post.tsx";

const RenderBlogPost: Lux.Page = async () => {
	const traverser = new FootnoteTraverser();
	await traverser.traverse(<BlogPost/>);
	const footnoteOrder = traverser.state;
	return (
		<FootnoteOrderContextLayer value={{ order: footnoteOrder }}>
			<BlogPost/>
		</FootnoteOrderContextLayer>
	);
};

export default RenderBlogPost;
export { RenderBlogPost as Example };
