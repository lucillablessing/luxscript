import assert                      from "node:assert/strict";
import { describe, it }            from "node:test";
import Lux                         from "@lux/luxscript";
import { AnotherContextConsumer,
         AnotherContextPropagator,
         TestContextConsumer,
         TestContextPropagator }   from "../components/context.tsx";
import { assertAllRender,
         assertFailsToRender,
         assertRenders }           from "../helpers/asserts.ts";
import { AnotherContextLayer,
         TestContextLayer }        from "../helpers/contexts.ts";



describe("luxscript context", () => {
	it("can pass basic values", async () => {
		await assertRenders(
			<TestContextLayer value={5}>
				<TestContextConsumer/>
			</TestContextLayer>,
			'<samp>5</samp>\n',
		);
	});

	it("can pass values through many in-between nodes", async () => {
		await assertRenders(
			<TestContextLayer value={5}>
				<html>
					<body>
						<TestContextConsumer/>
					</body>
				</html>
			</TestContextLayer>,
			'<html>\n' +
			'	<body>\n' +
			'		<samp>5</samp>\n' +
			'	</body>\n' +
			'</html>\n',
		);
	});

	it("can override values", async () => {
		await assertRenders(
			<TestContextLayer value={6}>
				<html>
					<body>
					<TestContextConsumer/>
					<TestContextLayer value={5}>
							<TestContextConsumer/>
					</TestContextLayer>
					<TestContextConsumer/>
					</body>
				</html>
			</TestContextLayer>,
			'<html>\n' +
			'	<body>\n' +
			'		<samp>6</samp>\n' +
			'		<samp>5</samp>\n' +
			'		<samp>6</samp>\n' +
			'	</body>\n' +
			'</html>\n',
		);
	});

	it("can propagate values from previous values of itself", async () => {
		await assertRenders(
			<TestContextLayer value={5}>
				<TestContextPropagator>
					<TestContextConsumer/>
				</TestContextPropagator>
			</TestContextLayer>,
			'<samp>6</samp>\n',
		);
	});

	it("rejects if no value is found", async () => {
		await assertFailsToRender(
			<TestContextConsumer/>,
			error => {
				assert(typeof error === "object");
				assert.partialDeepStrictEqual(
					{ ...error },
					{
						"code":    "contextNotProvided",
						"details": {
							"contextName": "TestContext",
						},
					},
				);
				return true;
			},
		);
	});
});


describe("luxscript context", () => {
	it("can handle multiple contexts in the same tree", async () => {
		await assertAllRender(
			[
				<TestContextLayer value={5}>
					<AnotherContextLayer value="hi!">
						<TestContextConsumer/>
						<AnotherContextConsumer/>
					</AnotherContextLayer>
				</TestContextLayer>,
				<AnotherContextLayer value="hi!">
					<TestContextLayer value={5}>
						<TestContextConsumer/>
						<AnotherContextConsumer/>
					</TestContextLayer>
				</AnotherContextLayer>
			],
			'<samp>5</samp>\n' +
			'<samp>hi!</samp>\n',
		);
	});

	it("can override values in each of multiple contexts", async () => {
		await assertRenders(
			<TestContextLayer value={5}>
				<AnotherContextLayer value="hi!">
					<TestContextConsumer/>
					<AnotherContextConsumer/>
					<TestContextLayer value={6}>
						<TestContextConsumer/>
						<AnotherContextConsumer/>
					</TestContextLayer>
					<AnotherContextLayer value="hello!">
						<TestContextConsumer/>
						<AnotherContextConsumer/>
						<TestContextLayer value={6}>
							<TestContextConsumer/>
							<AnotherContextConsumer/>
						</TestContextLayer>
					</AnotherContextLayer>
				</AnotherContextLayer>
			</TestContextLayer>,
			'<samp>5</samp>\n' +
			'<samp>hi!</samp>\n' +
			'<samp>6</samp>\n' +
			'<samp>hi!</samp>\n' +
			'<samp>5</samp>\n' +
			'<samp>hello!</samp>\n' +
			'<samp>6</samp>\n' +
			'<samp>hello!</samp>\n',
		);
	});

	it("can propagate values in each of multiple contexts", async () => {
		await assertRenders(
			<TestContextLayer value={5}>
				<AnotherContextLayer value="unimpressed">
					<TestContextConsumer/>
					<AnotherContextConsumer/>
					<TestContextPropagator>
						<TestContextConsumer/>
						<AnotherContextConsumer/>
					</TestContextPropagator>
					<AnotherContextPropagator>
						<TestContextConsumer/>
						<AnotherContextConsumer/>
						<TestContextPropagator>
							<TestContextConsumer/>
							<AnotherContextConsumer/>
						</TestContextPropagator>
					</AnotherContextPropagator>
				</AnotherContextLayer>
			</TestContextLayer>,
			'<samp>5</samp>\n' +
			'<samp>unimpressed</samp>\n' +
			'<samp>6</samp>\n' +
			'<samp>unimpressed</samp>\n' +
			'<samp>5</samp>\n' +
			'<samp>unimpressed!</samp>\n' +
			'<samp>6</samp>\n' +
			'<samp>unimpressed!</samp>\n',
		)
	});

	it("rejects if no value is found in the right context", async t => {
		await t.test("provided Another, needed Test", async () => {
			await assertFailsToRender(
				<AnotherContextLayer value="hi!">
					<TestContextConsumer/>
				</AnotherContextLayer>,
				error => {
					assert(typeof error === "object");
					assert.partialDeepStrictEqual(
						{ ...error },
						{
							"code":    "contextNotProvided",
							"details": {
								"contextName": "TestContext",
							},
						},
					);
					return true;
				},
			);
		});
		await t.test("provided Test, needed Another", async () => {
			await assertFailsToRender(
				<TestContextLayer value={5}>
					<AnotherContextConsumer/>
				</TestContextLayer>,
				error => {
					assert(typeof error === "object");
					assert.partialDeepStrictEqual(
						{ ...error },
						{
							"code":    "contextNotProvided",
							"details": {
								"contextName": "AnotherContext",
							},
						},
					);
					return true;
				},
			);
		});
	});
});
