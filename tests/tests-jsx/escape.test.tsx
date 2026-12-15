import { describe, it }   from "node:test";
import Lux                from "@lux/luxscript";
import { assertAllRender,
         assertRenders }  from "../helpers/asserts.ts";



describe("luxscript rendering", () => {
	it("HTML-escapes text properly", async t => {
		await t.test("escapes < to &lt; in text", async () => {
			await assertRenders(
				<code>{"2 + 2 < 5"}</code>,
				'<code>2 + 2 &lt; 5</code>\n',
			);
		});
		await t.test("escapes lone & to &amp; in text", async () => {
			await assertRenders(
				<p>{"2 & 3 = 1"}</p>,
				'<p>2 &amp; 3 = 1</p>\n',
			);
		});
		await t.test("does not escape > to &gt; in text", async () => {
			await assertRenders(
				<p _="~">the <code>{"<p>"}</code> element</p>,
				'<p>the <code>&lt;p></code> element</p>\n',
			);
		});
		await t.test("does not escape \" to &quot; in text", async () => {
			await assertRenders(
				<p>{'"foo" .. "bar" = "foobar"'}</p>,
				'<p>"foo" .. "bar" = "foobar"</p>\n',
			);
		});
	});

	it("HTML-escapes attributes properly", async t => {
		await t.test("escapes \" to &quot; in attributes", async () => {
			await assertRenders(
				<button
					_="^"
					data-script={"on click put \"yay!\" into me"}
				>click me</button>,
				'<button\n' +
				'	data-script="on click put &quot;yay!&quot; into me"\n' +
				'>click me</button>\n',
			);
		});
		await t.test("escapes lone & to &amp; in attributes", async () => {
			await assertRenders(
				<img
					_="^"
					alt={"Dash & Zash fake company logo"}
					src="/dash-and-zash-logo.jpg"
				/>,
				'<img\n' +
				'	alt="Dash &amp; Zash fake company logo"\n' +
				'	src="/dash-and-zash-logo.jpg"\n' +
				'/>\n',
			);
		});
		await t.test("does not escape ' to &apos; in attributes", async () => {
			await assertRenders(
				<img
					_="^"
					alt="Portrait of my sister's daughter"
					src="/portrait.jpg"
				/>,
				'<img\n' +
				'	alt="Portrait of my sister\'s daughter"\n' +
				'	src="/portrait.jpg"\n' +
				'/>\n',
			);
		});
		await t.test("does not escape < to &lt; in attributes", async () => {
			await assertRenders(
				<br data-source={'"<br/>"'} />,
				'<br data-source="&quot;<br/>&quot;" />\n',
			);
		});
	});

	it("has idempotent escaping", async t => {
		await t.test("leaves &lt; as &lt;", async () => {
			await assertAllRender(
				[
					<p>{"2 + 2 < 5"}</p>,
					<p>{"2 + 2 &lt; 5"}</p>,
				],
				'<p>2 + 2 &lt; 5</p>\n',
			);
		});
		await t.test("leaves &amp; as &amp;", async () => {
			await assertAllRender(
				[
					<p>{"2 & 3 = 1"}</p>,
					<p>{"2 &amp; 3 = 1"}</p>,
				],
				'<p>2 &amp; 3 = 1</p>\n',
			);
		});
		await t.test("leaves &quot; as &quot;", async () => {
			await assertAllRender(
				[
					<img alt={"Person saying \"hi\""} />,
					<img alt={"Person saying &quot;hi&quot;"} />,
				],
				'<img alt="Person saying &quot;hi&quot;" />\n',
			);
		});
	});

	it("has smart escaping for &", async t => {
		await t.test("escapes it when it's lone", async () => {
			await assertRenders(
				<kbd>mkdir test && cd test</kbd>,
				'<kbd>mkdir test &amp;&amp; cd test</kbd>\n',
			);
		});
		await t.test("doesn't escape it in a named reference", async () => {
			await assertRenders(
				<p>{"you&apos;re awesome!"}</p>,
				'<p>you&apos;re awesome!</p>\n',
			);
		});
		await t.test("doesn't escape it in a decimal reference", async () => {
			await assertRenders(
				<p>{"you&#39;re awesome!"}</p>,
				'<p>you&#39;re awesome!</p>\n',
			);
		});
		await t.test("doesn't escape it in a hex reference", async () => {
			await assertRenders(
				<p>{"you&#x27;re awesome!"}</p>,
				'<p>you&#x27;re awesome!</p>\n',
			);
			await assertRenders(
				<p>{"you&#X27;re awesome!"}</p>,
				'<p>you&#X27;re awesome!</p>\n',
			);
		});
		await t.test("does escape it in an empty reference", async () => {
			await assertRenders(
				<p>{"&;"}</p>,
				'<p>&amp;;</p>\n',
			);
		});
		await t.test("does escape it in a malformed reference", async () => {
			await assertRenders(
				<p>{"&forbidden:character;"}</p>,
				'<p>&amp;forbidden:character;</p>\n',
			);
		});
	});
});
