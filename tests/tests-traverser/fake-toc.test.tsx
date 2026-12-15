import { describe, it }      from "node:test";
import Lux                   from "@lux/luxscript";
import { ApplyFakeToc, Toc } from "../components/traverser.tsx";
import { assertRenders }     from "../helpers/asserts.ts";



describe("FakeTocTraverser", () => {
	it("can make a table of contents for basic headings", async () => {
		await assertRenders(
			<ApplyFakeToc>
				<Toc/>
				<h1>A cool blog post</h1>
				<h2>Introduction</h2>
				<h2>Some weird section in the middle</h2>
				<h2>Conclusion</h2>
				<h2>Footnotes</h2>
			</ApplyFakeToc>,
			'<ol start="0">\n' +
			'	<li>Introduction</li>\n' +
			'	<li>Some weird section in the middle</li>\n' +
			'	<li>Conclusion</li>\n' +
			'	<li>Footnotes</li>\n' +
			'</ol>\n' +
			'<h1>A cool blog post</h1>\n' +
			'<h2>Introduction</h2>\n' +
			'<h2>Some weird section in the middle</h2>\n' +
			'<h2>Conclusion</h2>\n' +
			'<h2>Footnotes</h2>\n',
		);
	});

	it("can include headings nested in other stuff", async () => {
		await assertRenders(
			<ApplyFakeToc>
				<html>
					<body>
						<Toc/>
						<main>
							<h1>A cool blog post</h1>
							<h2>Introduction</h2>
							<div class="special-section">
								<h2>Heading here!</h2>
							</div>
							<h2>Conclusion</h2>
							<hr/>
							<div class="footnote-box">
								<h2>Footnotes</h2>
							</div>
						</main>
					</body>
				</html>
			</ApplyFakeToc>,
			'<html>\n' +
			'	<body>\n' +
			'		<ol start="0">\n' +
			'			<li>Introduction</li>\n' +
			'			<li>Heading here!</li>\n' +
			'			<li>Conclusion</li>\n' +
			'			<li>Footnotes</li>\n' +
			'		</ol>\n' +
			'		<main>\n' +
			'			<h1>A cool blog post</h1>\n' +
			'			<h2>Introduction</h2>\n' +
			'			<div class="special-section">\n' +
			'				<h2>Heading here!</h2>\n' +
			'			</div>\n' +
			'			<h2>Conclusion</h2>\n' +
			'			<hr/>\n' +
			'			<div class="footnote-box">\n' +
			'				<h2>Footnotes</h2>\n' +
			'			</div>\n' +
			'		</main>\n' +
			'	</body>\n' +
			'</html>\n',
		);
	});
});
