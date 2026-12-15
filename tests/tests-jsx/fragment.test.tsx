import { describe, it }   from "node:test";
import Lux,
       { $,
         _,
         Each,
         Fragment }       from "@lux/luxscript";
import { assertAllRender,
         assertRenders }  from "../helpers/asserts.ts";



describe("<Fragment/>", () => {
	it("correctly renders with <></> syntax", async t => {
		await t.test("renders an empty fragment", async () => {
			await assertRenders(
				<></>,
				'\n',
			);
		});
		await t.test("renders one element in a fragment", async () => {
			await assertRenders(
				<>
					<samp>Hello World!</samp>
				</>,
				'<samp>Hello World!</samp>\n',
			);
		});
		await t.test("renders two elements in a fragment", async () => {
			await assertRenders(
				<>
					<kbd>echo "Hello World!"</kbd>
					<samp>Hello World!</samp>
				</>,
				'<kbd>echo "Hello World!"</kbd>\n' +
				'<samp>Hello World!</samp>\n',
			);
		});
		await t.test("renders three elements in a fragment", async () => {
			await assertRenders(
				<>
					<h1>Chapter 0</h1>
					<p>Where I babble a great deal about luxscript</p>
					<hr/>
				</>,
				'<h1>Chapter 0</h1>\n' +
				'<p>Where I babble a great deal about luxscript</p>\n' +
				'<hr/>\n',
			);
		});
	});

	it("correctly renders with <_></_> syntax", async t => {
		await t.test("renders an empty fragment", async () => {
			await assertRenders(
				<_></_>,
				'\n',
			);
		});
		await t.test("renders two elements in a fragment", async () => {
			await assertRenders(
				<_>
					<kbd>echo "Hello World!"</kbd>
					<samp>Hello World!</samp>
				</_>,
				'<kbd>echo "Hello World!"</kbd>\n' +
				'<samp>Hello World!</samp>\n',
			);
		});
	});

	it("correctly renders with alternative syntaxes", async t => {
		const fragmentInvocations: ReadonlyArray<(
			...them: Lux.ChildrenType[]
		) => Lux.ComponentOut> = [
			(...them) => $(_, null, ...them),
			(...them) => $(Fragment, null, ...them),
			(...them) => $("", null, ...them),
		] as const;
		for (const invocation of fragmentInvocations) {
			const description = `${invocation} syntax`;
			await t.test(description, async () => {
				await assertRenders(
					invocation(
						<kbd>echo "Hello World!"</kbd>,
						<samp>Hello World!</samp>,
					),
					'<kbd>echo "Hello World!"</kbd>\n' +
					'<samp>Hello World!</samp>\n',
				);
			});
		}
	});

	it("correctly renders with layout directives", async t => {
		await t.test("fragment with ~", async () => {
			await assertRenders(
				<_ _="~">
					<h1>title</h1>
					<p>subtitle</p>
				</_>,
				'<h1>title</h1><p>subtitle</p>\n',
			);
		});
		await t.test("fragment with =", async () => {
			await assertRenders(
				<_ _="=">
					<h1>title</h1>
					<p>subtitle</p>
				</_>,
				'<h1>title</h1><p>subtitle</p>\n',
			);
		});
		await t.test("fragment with |", async () => {
			await assertRenders(
				<_ _="|">
					<h1>title</h1>
					<p>subtitle</p>
				</_>,
				'<h1>title</h1>\n' +
				'<p>subtitle</p>\n',
			);
		});
		await t.test("fragment with <>", async () => {
			await assertAllRender(
				[
					<_ _="~">
						<_ _=">">this</_>
						<_ _=">">is</_>
						fun
					</_>,
					<_ _="~">
						this
						<_ _="<">is</_>
						<_ _="<">fun</_>
					</_>,
					<_ _="~">
						this
						<_ _="<>">is</_>
						fun
					</_>,
				],
				'this is fun\n',
			);
		});
		await t.test("fragment with {}", async () => {
			await assertAllRender(
				[
					<_ _="~">
						<_ _="}">this</_>
						<_ _="}">is</_>
						fun
					</_>,
					<_ _="~">
						this
						<_ _="{">is</_>
						<_ _="{">fun</_>
					</_>,
					<_ _="~">
						this
						<_ _="{}">is</_>
						fun
					</_>,
				],
				'this is fun\n',
			);
		});
		await t.test("fragment with $", async () => {
			await assertRenders(
				<_ _="~">
					line<_ _="$" />
					break
				</_>,
				'line\n' +
				'break\n',
			);
		});
	});

	it("ignores all attributes and non-layout directives", async t => {
		const fragmentInvocations: ReadonlyArray<(
			props: object | null,
			...them: Lux.ChildrenType[]
		) => Lux.ComponentOut> = [
			(props, ...them) => $(_, props, ...them),
			(props, ...them) => $("", props, ...them),
		] as const;
		for (const invocation of fragmentInvocations) {
			const description = (
				"ignores all attributes " +
				`when invoked with ${invocation}`
			);
			await t.test(description, async () => {
				await assertAllRender(
					[
						<><p>hi!</p></>,
						invocation(null, <p>hi!</p>),
						invocation({}, <p>hi!</p>),
						invocation({ "id": "nothing" }, <p>hi!</p>),
						invocation({ "class": "nothing" }, <p>hi!</p>),
						invocation({ "$$": "nothing" }, <p>hi!</p>),
						invocation({ "disabled": true }, <p>hi!</p>),
						invocation({
							"href": "#",
							"src":  "/bogus.txt",
						}, <p>hi!</p>),
					],
					'<p>hi!</p>\n',
				);
			});
		}
		for (const invocation of fragmentInvocations) {
			const description = (
				"ignores names set on _ " +
				`when invoked with ${invocation}`
			);
			await t.test(description, async () => {
				await assertAllRender(
					[
						invocation({}, <p>hi!</p>),
						invocation({ "_": "#id" }, <p>hi!</p>),
						invocation({ "_": ".class" }, <p>hi!</p>),
						invocation({ "_": ".class0.class1" }, <p>hi!</p>),
						invocation({ "_": "#id.class" }, <p>hi!</p>),
						invocation({ "_": ".class#id" }, <p>hi!</p>),
					],
					'<p>hi!</p>\n',
				);
			});
		}
		for (const invocation of fragmentInvocations) {
			const description = (
				"ignores class:list " +
				`when invoked with ${invocation}`
			);
			await t.test(description, async () => {
				await assertAllRender(
					[
						invocation({}, <p>hi!</p>),
						invocation({ "class:list": "nothing" }, <p>hi!</p>),
						invocation({ "class:list": ["nothing"] }, <p>hi!</p>),
						invocation({
							"class:list": { "nothing": true },
						}, <p>hi!</p>),
					],
					'<p>hi!</p>\n',
				);
			});
		}
		for (const invocation of fragmentInvocations) {
			const description = (
				"ignores style:set " +
				`when invoked with ${invocation}`
			);
			await t.test(description, async () => {
				await assertAllRender(
					[
						invocation({}, <p>hi!</p>),
						invocation({
							"style:set": { "color": "red" },
						}, <p>hi!</p>),
					],
					'<p>hi!</p>\n',
				);
			});
		}
	});

	it("ignores the name part of _ but respects layouts", async t => {
		await t.test("fragment with ~", async () => {
			await assertAllRender(
				[
					<_ _="~">
						<h1>title</h1>
						<p>subtitle</p>
					</_>,
					<_ _="~.class#id">
						<h1>title</h1>
						<p>subtitle</p>
					</_>,
					<_ _=".class#id~">
						<h1>title</h1>
						<p>subtitle</p>
					</_>,
				],
				'<h1>title</h1><p>subtitle</p>\n',
			);
		});
		await t.test("fragment with |", async () => {
			await assertAllRender(
				[
					<_ _="|">
						<h1>title</h1>
						<p>subtitle</p>
					</_>,
					<_ _="|.class#id">
						<h1>title</h1>
						<p>subtitle</p>
					</_>,
					<_ _=".class#id|">
						<h1>title</h1>
						<p>subtitle</p>
					</_>,
				],
				'<h1>title</h1>\n' +
				'<p>subtitle</p>\n',
			);
		});
	});

	it("ensures that fragments are transparent", async t => {
		await t.test("ensures that fragments are idempotent", async () => {
			await assertAllRender(
				[
					<p>hi!</p>,
					<><p>hi!</p></>,
					<><><p>hi!</p></></>,
					<p _="~"><>hi!</></p>,
					<p _="~"><><>hi!</></></p>,
				],
				'<p>hi!</p>\n',
			);
		});
		await t.test("prevents the dangling details bug", async () => {
			await assertAllRender(
				[
					<details>
						<summary>category</summary>
					</details>,
					<details>
						<summary>category</summary>
						<></>
					</details>,
					<details>
						<summary>category</summary>
						<Each in={[]}>{({ it }) => (
							<p>{it}</p>
						)}</Each>
					</details>,
				],
				'<details>\n' +
				'	<summary>category</summary>\n' +
				'</details>\n',
			);
		});
	});
});
