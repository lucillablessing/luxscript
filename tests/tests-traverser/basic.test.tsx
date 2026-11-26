import { describe, it }     from "node:test";
import Lux,
       { Comment,
         Doctype,
         unsafe }           from "luxscript";
import { TestComponent }    from "../components/components.tsx";
import { Traversed }        from "../components/traverser.tsx";
import { assertRenders }    from "../helpers/asserts.ts";
import { TestContextLayer } from "../helpers/contexts.ts";
import { LoggerTraverser }  from "../helpers/traversers.ts";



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
});
