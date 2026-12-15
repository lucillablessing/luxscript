import { describe, it }                from "node:test";
import Lux                             from "@lux/luxscript";
import { FakeStyledSpan,
         FakeStylesContextPropagator } from "../components/context.tsx";
import { assertRenders }               from "../helpers/asserts.ts";
import { FakeStylesContextLayer }      from "../helpers/contexts.ts";



describe("FakeStylesContext", () => {
	it("can pass basic values", async () => {
		await assertRenders(
			<FakeStylesContextLayer
				value={{ "style": { "color": "red" } }}
			>
				<FakeStyledSpan>hi!</FakeStyledSpan>
			</FakeStylesContextLayer>,
			'<span style="color: red">hi!</span>\n',
		);
	});

	it("can propagate values", async () => {
		await assertRenders(
			<FakeStylesContextLayer
				value={{ "style": { "color": "red" } }}
			>
				<FakeStylesContextPropagator
					style={{ "display": "none" }}
				>
					<FakeStyledSpan>hi!</FakeStyledSpan>
				</FakeStylesContextPropagator>
			</FakeStylesContextLayer>,
			'<span style="color: red; display: none">hi!</span>\n',
		);
	});

	it("can override values", async () => {
		await assertRenders(
			<FakeStylesContextLayer
				value={{ "style": { "color": "red" } }}
			>
				<FakeStylesContextPropagator
					style={{ "color": "blue" }}
				>
					<FakeStyledSpan>hi!</FakeStyledSpan>
				</FakeStylesContextPropagator>
			</FakeStylesContextLayer>,
			'<span style="color: blue">hi!</span>\n',
		);
	});
});
