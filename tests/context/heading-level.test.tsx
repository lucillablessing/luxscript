import { describe, it }     from "node:test";
import Lux                  from "luxscript";
import { assertRenders }    from "../asserts.ts";
import { Heading, Section } from "../components.ts";



describe("luxscript context example: HeadingLevelContext", () => {
	it("starts from a default value", async () => {
		await assertRenders(
			<Section>
				<Heading>This is a level 2 heading!</Heading>
			</Section>,
			'<section>\n' +
			'	<h2>This is a level 2 heading!</h2>\n' +
			'</section>\n',
		);
	});

	it("passes values up", async () => {
		await assertRenders(
			<Section>
				<Heading>Big section</Heading>
				<Section>
					<Heading>This is a level 3 heading!</Heading>
				</Section>
				<Heading>Another heading</Heading>
			</Section>,
			'<section>\n' +
			'	<h2>Big section</h2>\n' +
			'	<section>\n' +
			'		<h3>This is a level 3 heading!</h3>\n' +
			'	</section>\n' +
			'	<h2>Another heading</h2>\n' +
			'</section>\n',
		);
	});

	it("uses a default heading level outside of context", async () => {
		await assertRenders(
			<Heading>Out of context</Heading>,
			'<h2>Out of context</h2>\n',
		);
	});
});
