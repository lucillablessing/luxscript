import { describe, it }       from "node:test";
import Lux                    from "@lux/luxscript";
import { AnotherComponent,
         NestedComponent,
         TestBlockComponent,
         TestComponent,
         TestPeekComponent }  from "../components/components.tsx";
import { assertFailsToRender,
         assertRenders }      from "../helpers/asserts.ts";



describe("luxscript component execution", () => {
	it("renders basic components", async t => {
		await t.test("renders <TestComponent/>", async () => {
			await assertRenders(
				<TestComponent/>,
				'<div></div>\n',
			);
		});
		await t.test("renders <AnotherComponent/>", async () => {
			await assertRenders(
				<AnotherComponent/>,
				'<p>\n' +
				'	<kbd></kbd>\n' +
				'	<samp></samp>\n' +
				'</p>\n',
			);
		});
	});

	it("renders components with children", async t => {
		await t.test("renders <TestComponent/>", async () => {
			await assertRenders(
				<TestComponent>peek inside!</TestComponent>,
				'<div>peek inside!</div>\n',
			);
		});
		await t.test("renders <AnotherComponent/>", async () => {
			await assertRenders(
				<AnotherComponent>peek inside!</AnotherComponent>,
				'<p>\n' +
				'	<kbd></kbd>\n' +
				'	<samp>peek inside!</samp>\n' +
				'</p>\n',
			);
		});
	});

	it("renders components with a prop", async t => {
		await t.test("<TestComponent/> + prop", async () => {
			await assertRenders(
				<TestComponent prop="hey" />,
				'<div data-prop="hey"></div>\n',
			);
		});
		await t.test("<TestComponent/> + child + prop", async () => {
			await assertRenders(
				<TestComponent prop="hey">peek inside!</TestComponent>,
				'<div data-prop="hey">peek inside!</div>\n',
			);
		});
		await t.test("<AnotherComponent/> + prop", async () => {
			await assertRenders(
				<AnotherComponent prop="hoo" />,
				'<p>\n' +
				'	<kbd>hoo</kbd>\n' +
				'	<samp></samp>\n' +
				'</p>\n',
			);
		});
		await t.test("<AnotherComponent/> + child + prop", async () => {
			await assertRenders(
				<AnotherComponent prop="hoo">peek inside!</AnotherComponent>,
				'<p>\n' +
				'	<kbd>hoo</kbd>\n' +
				'	<samp>peek inside!</samp>\n' +
				'</p>\n',
			);
		});
	});

	it("renders nested components", async t => {
		await t.test("<NestedComponent/>", async () => {
			await assertRenders(
				<NestedComponent/>,
				'<section>\n' +
				'	<div></div>\n' +
				'	<div></div>\n' +
				'</section>\n',
			);
		});
		await t.test("<NestedComponent/> + child", async () => {
			await assertRenders(
				<NestedComponent>
					<p>End of the section</p>
				</NestedComponent>,
				'<section>\n' +
				'	<div></div>\n' +
				'	<div></div>\n' +
				'	<p>End of the section</p>\n' +
				'</section>\n',
			);
		});
		await t.test("<NestedComponent/> + prop", async () => {
			await assertRenders(
				<NestedComponent prop={5} secretProp="secret!" />,
				'<section>\n' +
				'	<div>5</div>\n' +
				'	<div>secret!</div>\n' +
				'</section>\n',
			);
		});
		await t.test("<NestedComponent/> + child + prop", async () => {
			await assertRenders(
				<NestedComponent prop={5} secretProp="secret!">
					<p>End of the section</p>
				</NestedComponent>,
				'<section>\n' +
				'	<div>5</div>\n' +
				'	<div>secret!</div>\n' +
				'	<p>End of the section</p>\n' +
				'</section>\n',
			);
		});
	});

	it("enables components to access and process directives", async t => {
		await t.test("<TestComponent/> mirrors directives", async () => {
			await assertRenders(
				<TestComponent
					_="|"
					class:list={{ "class": true }}
				>
					surprise!
				</TestComponent>,
				'<div class="class">\n' +
				'	surprise!\n' +
				'</div>\n',
			);
		});
		await t.test("TestBlockComponent/> edits directives", async () => {
			await assertRenders(
				<TestBlockComponent
					_="^"
					class:list={{ "class": true }}
				>
					also blocky!
				</TestBlockComponent>,
				'<div\n' +
				'	class="class"\n' +
				'>\n' +
				'	also blocky!\n' +
				'</div>\n',
			);
		});
	});

	it("enables components to access the `lux` argument", async t => {
		await t.test("lux.props", async () => {
			await assertRenders(
				<TestPeekComponent peeker={lux => lux.props} />,
				'<div>[object Object]</div>\n',
			);
		});
		await t.test("lux.directives", async () => {
			await assertRenders(
				<TestPeekComponent
					_="~"
					peeker={lux => lux.directives?.["_"]}
				/>,
				'<div>~</div>\n',
			);
		});
		await t.test("lux.children", async () => {
			await assertRenders(
				<TestPeekComponent peeker={lux => lux.children[0]}>
					{"hi from inside!"}
					{"I am ignored"}
				</TestPeekComponent>,
				'<div>hi from inside!</div>\n',
			);
		});
		await t.test("lux.name", async () => {
			await assertRenders(
				<TestPeekComponent peeker={lux => lux.name} />,
				'<div>TestPeekComponent</div>\n',
			);
		});
	});

	it("rejects components that return (promised) undefined", async t => {
		await t.test("bare undefined", async () => {
			const BadComponent = () => undefined;
			await assertFailsToRender(
				// @ts-expect-error
				<BadComponent/>,
				{ "code": "componentReturnedUndefined" },
			);
		});
		await t.test("Promise<undefined>", async () => {
			const BadComponent = async () => undefined;
			await assertFailsToRender(
				// @ts-expect-error
				<BadComponent/>,
				{ "code": "componentReturnedUndefined" },
			);
		});
		await t.test("implicit undefined", async () => {
			const BadComponent = () => {};
			await assertFailsToRender(
				// @ts-expect-error
				<BadComponent/>,
				{ "code": "componentReturnedUndefined" },
			);
		});
	});

	it("early rejects functions as things-to-render", async () => {
		await assertFailsToRender(
			TestComponent,
			{ "code": "renderGotFunction" },
		);
	});
});
