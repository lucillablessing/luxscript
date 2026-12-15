import { describe, it }            from "node:test";
import Lux                         from "@lux/luxscript";
import { AlignableH2,
         ApplyFakeHeadingAligner } from "../components/traverser.tsx";
import { assertRenders }           from "../helpers/asserts.ts";



describe("FakeHeadingAlignerTraverser", () => {
	it("can align a basic sequence of headings", async () => {
		await assertRenders(
			<ApplyFakeHeadingAligner>
				<h1>A cool blog post</h1>
				<AlignableH2>Introduction</AlignableH2>
				<AlignableH2>Some weird section in the middle</AlignableH2>
				<AlignableH2>Conclusion</AlignableH2>
				<AlignableH2>Footnotes</AlignableH2>
			</ApplyFakeHeadingAligner>,
			'<h1>A cool blog post</h1>\n' +
			'<h2 class="left">Introduction</h2>\n' +
			'<h2 class="right">Some weird section in the middle</h2>\n' +
			'<h2 class="left">Conclusion</h2>\n' +
			'<h2 class="right">Footnotes</h2>\n',
		);
	});

	it("can align headings nested in other stuff", async () => {
		await assertRenders(
			<ApplyFakeHeadingAligner>
				<html>
					<body>
						<main>
							<h1>A cool blog post</h1>
							<AlignableH2>Introduction</AlignableH2>
							<div class="special-section">
								<AlignableH2>Heading here!</AlignableH2>
							</div>
							<AlignableH2>Conclusion</AlignableH2>
							<hr/>
							<div class="footnote-box">
								<AlignableH2>Footnotes</AlignableH2>
							</div>
						</main>
					</body>
				</html>
			</ApplyFakeHeadingAligner>,
			'<html>\n' +
			'	<body>\n' +
			'		<main>\n' +
			'			<h1>A cool blog post</h1>\n' +
			'			<h2 class="left">Introduction</h2>\n' +
			'			<div class="special-section">\n' +
			'				<h2 class="right">Heading here!</h2>\n' +
			'			</div>\n' +
			'			<h2 class="left">Conclusion</h2>\n' +
			'			<hr/>\n' +
			'			<div class="footnote-box">\n' +
			'				<h2 class="right">Footnotes</h2>\n' +
			'			</div>\n' +
			'		</main>\n' +
			'	</body>\n' +
			'</html>\n',
		);
	});
});
