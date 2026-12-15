import assert                 from "node:assert/strict";
import { describe, it, mock } from "node:test";
import Lux,
       { _,
         Comment,
         Doctype,
         Fragment,
         Node,
         unsafe }             from "@lux/luxscript";
import { NestedComponent,
         TestComponent }      from "../components/components.tsx";
import { Traversed }          from "../components/traverser.tsx";
import { assertAllRender,
         assertRenders }      from "../helpers/asserts.ts";
import { TestContextLayer }   from "../helpers/contexts.ts";
import { HtmlModeTraverser,
         LoggerTraverser,
         NodeNamerTraverser,
         SpyTraverser }       from "../helpers/traversers.ts";



describe("Traverser", () => {
	it("fires events", async t => {
		await t.test("fires an event at start and end", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()} />,
				'event fired at start\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires an event at text nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					some text here
				</Traversed>,
				'event fired at start\n' +
				'event fired at text\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires an event at raw HTML nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					{unsafe(html => html(""))}
				</Traversed>,
				'event fired at start\n' +
				'event fired at html\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires events at atomic nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					<html>
						{"ooh, an HTML element!"}
						{"what events will this fire, I wonder..."}
					</html>
				</Traversed>,
				'event fired at start\n' +
				'event fired before atomic\n' +
				'event fired at text\n' +
				'event fired amidst atomic\n' +
				'event fired at text\n' +
				'event fired after atomic\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires events at virtual nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					<TestComponent>
						{"we got some children here"}
						{"they'll be passed down"}
					</TestComponent>
				</Traversed>,
				'event fired at start\n' +
				'event fired before virtual\n' +
				'event fired before atomic\n' +
				'event fired at text\n' +
				'event fired amidst atomic\n' +
				'event fired at text\n' +
				'event fired after atomic\n' +
				'event fired after virtual\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires an event at doctype nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					<Doctype/>
				</Traversed>,
				'event fired at start\n' +
				'event fired before virtual\n' +
				'event fired at doctype\n' +
				'event fired after virtual\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires events at comment nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					<Comment>
						{"'tis a comment"}
						{"and piece of text"}
					</Comment>
				</Traversed>,
				'event fired at start\n' +
				'event fired before virtual\n' +
				'event fired before comment\n' +
				'event fired at text\n' +
				'event fired amidst comment\n' +
				'event fired at text\n' +
				'event fired after comment\n' +
				'event fired after virtual\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires events at fragment nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					<>
						{"what have we here?"}
						{"a JSX fragment, maybe?"}
					</>
				</Traversed>,
				'event fired at start\n' +
				'event fired before virtual\n' +
				'event fired before fragment\n' +
				'event fired at text\n' +
				'event fired amidst fragment\n' +
				'event fired at text\n' +
				'event fired after fragment\n' +
				'event fired after virtual\n' +
				'event fired at end\n',
			);
		});
		await t.test("fires events at context nodes", async () => {
			await assertRenders(
				<Traversed _="|" with={new LoggerTraverser()}>
					<TestContextLayer value={5}>
						{"not consuming the context"}
						{"just kinda chillin'"}
					</TestContextLayer>
				</Traversed>,
				'event fired at start\n' +
				'event fired before virtual\n' +
				'event fired before context\n' +
				'event fired at text\n' +
				'event fired amidst context\n' +
				'event fired at text\n' +
				'event fired after context\n' +
				'event fired after virtual\n' +
				'event fired at end\n',
			);
		});
	});

	it("can read the `it` property", async t => {
		let result: unknown[] = [];
		const textCallback = (it: string) => {
			result.push(it);
		};
		const rawHtmlCallback = (it: { inner: { content?: unknown } }) => {
			result.push(it.inner.content);
		};
		const doctypeCallback = (it: { inner: { doctype?: unknown } }) => {
			result.push(it.inner.doctype);
		}
		const semiFullNodeCallback = (it: Lux.NodeType) => {
			result.push(Node.directives(it));
			result.push(Node.children(it)?.length ?? 0);
		};
		const fullNodeCallback = (it: Lux.NodeType) => {
			result.push(typeof Node.tag(it));
			result.push(Node.tagName(it));
			result.push(Node.props(it));
			result.push(Node.directives(it));
			result.push(Node.children(it)?.length ?? 0);
		};
		const testCases = {
			"text": (
				<>
					<>this is some text!</>
					<i><b>even more text!</b></i>
				</>
			),
			"html": (
				unsafe(html => (
					<html>
						<body>
							<div>
								{html("<dangerous html></dangerous>")}
							</div>
						</body>
					</html>
				))
			),
			"doctype": (
				<Doctype is="HTML" />
			),
			"comment": (
				<Comment _="{}">
					{"this is an HTML comment"}
					{"with three children nodes, behold:"}
					{3}
				</Comment>
			),
			"fragment": (
				<Fragment _="|">
					<>
						what have we here?
						<_ _="~">looks like a nested fragment to me!</_>
					</>
				</Fragment>
			),
			"context": (
				<TestContextLayer _="$" value={5}>
					{"there's nothing here"}
					{"this context ain't bein' consumed"}
				</TestContextLayer>
			),
			"atomic": (
				<body _="|">
					<a href="/index.html">
						Back to home
					</a>
				</body>
			),
			"virtual": (
				<NestedComponent class:list="a b c" prop={5}>
					{"I call two more TestComponents inside me!"}
					{"I also have two children!"}
				</NestedComponent>
			),
		} as const;
		const expected = {
			"text":     [2, ["this is some text!", "even more text!"]],
			"html":     [1, ["<dangerous html></dangerous>"]],
			"doctype":  [1, ["HTML"]],
			"comment":  [1, [{ "_": "{}" }, 3]],
			"fragment": [3, [{ "_": "|" }, 1, undefined, 2, { "_": "~" }, 1]],
			"context":  [1, [{ "_": "$" }, 2]],
			"atomic":   [2, [
				"string",
				"body",
				{},
				{ "_": "|" },
				1,
				"string",
				"a",
				{ "href": "/index.html" },
				undefined,
				1,
			]],
			"virtual": [3, [
				"function",
				"NestedComponent",
				{ "prop": 5 },
				{ "class:list": "a b c" },
				2,
				"function",
				"TestComponent",
				{},
				undefined,
				1,
				"function",
				"TestComponent",
				{},
				undefined,
				0,
			]],
		} as const;

		await t.test("in text nodes", async () => {
			result = [];
			const textCallbackMock = mock.fn(textCallback);
			const traverser = new SpyTraverser({
				"text": textCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["text"];
			await traverser.traverse(testCases["text"]);
			assert.equal(
				textCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});

		await t.test("in raw HTML nodes", async () => {
			result = [];
			const rawHtmlCallbackMock = mock.fn(rawHtmlCallback);
			const traverser = new SpyTraverser({
				"html": rawHtmlCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["html"];
			await traverser.traverse(testCases["html"]);
			assert.equal(
				rawHtmlCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});

		await t.test("in doctype nodes", async () => {
			result = [];
			const doctypeCallbackMock = mock.fn(doctypeCallback);
			const traverser = new SpyTraverser({
				"doctype": doctypeCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["doctype"];
			await traverser.traverse(testCases["doctype"]);
			assert.equal(
				doctypeCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});

		await t.test("in comment nodes", async () => {
			result = [];
			const semiFullNodeCallbackMock = mock.fn(semiFullNodeCallback);
			const traverser = new SpyTraverser({
				"comment": semiFullNodeCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["comment"];
			await traverser.traverse(testCases["comment"]);
			assert.equal(
				semiFullNodeCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});

		await t.test("in fragment nodes", async () => {
			result = [];
			const semiFullNodeCallbackMock = mock.fn(semiFullNodeCallback);
			const traverser = new SpyTraverser({
				"fragment": semiFullNodeCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["fragment"];
			await traverser.traverse(testCases["fragment"]);
			assert.equal(
				semiFullNodeCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});

		await t.test("in context nodes", async () => {
			result = [];
			const semiFullNodeCallbackMock = mock.fn(semiFullNodeCallback);
			const traverser = new SpyTraverser({
				"context": semiFullNodeCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["context"];
			await traverser.traverse(testCases["context"]);
			assert.equal(
				semiFullNodeCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});

		await t.test("in atomic nodes", async () => {
			result = [];
			const fullNodeCallbackMock = mock.fn(fullNodeCallback);
			const traverser = new SpyTraverser({
				"atomic": fullNodeCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["atomic"];
			await traverser.traverse(testCases["atomic"]);
			assert.equal(
				fullNodeCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});

		await t.test("in virtual nodes", async () => {
			result = [];
			const fullNodeCallbackMock = mock.fn(fullNodeCallback);
			const traverser = new SpyTraverser({
				"virtual": fullNodeCallbackMock,
			});
			const [expectedCallCount, expectedResult] = expected["virtual"];
			await traverser.traverse(testCases["virtual"]);
			assert.equal(
				fullNodeCallbackMock.mock.callCount(),
				expectedCallCount,
			);
			assert.deepEqual(result, expectedResult);
			mock.reset();
		});
	});

	it("can read the `currentNode` property", async t => {
		await t.test("for one atomic node", async () => {
			await assertRenders(
				<Traversed _="|" with={new NodeNamerTraverser()}>
					<a></a>
				</Traversed>,
				'atomic a\n',
			);
		});
		await t.test("for one function component with child", async () => {
			await assertRenders(
				<Traversed _="|" with={new NodeNamerTraverser()}>
					<TestComponent>text here</TestComponent>
				</Traversed>,
				'virtual TestComponent\n' +
				'atomic div\n',
			);
		});
		await t.test("nodes without tag names are invisible", async () => {
			await assertAllRender(
				[
					<Traversed _="|" with={new NodeNamerTraverser()}>
						<></>
					</Traversed>,
					<Traversed _="|" with={new NodeNamerTraverser()}>
						<Fragment/>
					</Traversed>,
				],
				'\n',
			);
		});
	});

	it("can read the `htmlMode` property", async t => {
		await t.test("as 'normal'", async () => {
			await assertRenders(
				<Traversed _="|" with={new HtmlModeTraverser()}>
					<a></a>
				</Traversed>,
				'normal\n',
			);
		});
		await t.test("as 'void'", async () => {
			await assertAllRender(
				[
					<Traversed _="|" with={new HtmlModeTraverser()}>
						<br/>
					</Traversed>,
					<Traversed _="|" with={new HtmlModeTraverser()}>
						<img/>
					</Traversed>,
				],
				'void\n',
			);
		});
		await t.test("as 'rawText'", async () => {
			await assertAllRender(
				[
					<Traversed _="|" with={new HtmlModeTraverser()}>
						<script></script>
					</Traversed>,
					<Traversed _="|" with={new HtmlModeTraverser()}>
						<style></style>
					</Traversed>,
				],
				'rawText\n',
			);
		});
		await t.test("as 'escapableRawText'", async () => {
			await assertAllRender(
				[
					<Traversed _="|" with={new HtmlModeTraverser()}>
						<textarea></textarea>
					</Traversed>,
					<Traversed _="|" with={new HtmlModeTraverser()}>
						<title></title>
					</Traversed>,
				],
				'escapableRawText\n',
			);
		});
		await t.test("as 'comment'", async () => {
			await assertRenders(
				<Traversed _="|" with={new HtmlModeTraverser()}>
					<Comment/>
				</Traversed>,
				'normal\n' +
				'comment\n',
			);
		});
		await t.test("as 'foreign'", async () => {
			await assertRenders(
				<Traversed _="|" with={new HtmlModeTraverser()}>
					<svg></svg>
				</Traversed>,
				'foreign\n',
			);
		});
	});
});
