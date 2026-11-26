import { describe, it }        from "node:test";
import Lux, { _ }              from "luxscript";
import { TestForm }            from "../components/simple-components.tsx";
import { assertAllRender,
         assertAllRenderOneOf,
         assertRenders }       from "../helpers/asserts.ts";



describe("the `_` directive", () => {
	it("exhibits correct behavior for the ~ sigil", async t => {
		await t.test("correctly handles default-inline elements", async () => {
			await assertRenders(
				<mark _="~">some inline text</mark>,
				'<mark>some inline text</mark>\n',
			);
		});
		await t.test("correctly handles default-block elements", async () => {
			await assertRenders(
				<ul _="~">
					<li>first item</li>
					<li>second item</li>
				</ul>,
				'<ul><li>first item</li><li>second item</li></ul>\n',
			);
		});
	});

	it("exhibits correct behavior for the = sigil", async t => {
		await t.test("correctly handles default-inline elements", async () => {
			await assertRenders(
				<mark _="=">some inline text</mark>,
				'<mark>\n' +
				'	some inline text\n' +
				'</mark>\n',
			);
		});
		await t.test("correctly handles default-block elements", async () => {
			await assertRenders(
				<ul _="=">
					<li>first item</li>
					<li>second item</li>
				</ul>,
				'<ul>\n' +
				'	<li>first item</li><li>second item</li>\n' +
				'</ul>\n',
			);
		});
	});

	it("exhibits correct behavior for the | sigil", async t => {
		await t.test("correctly handles default-inline elements", async () => {
			await assertRenders(
				<mark _="|">some inline text</mark>,
				'<mark>\n' +
				'	some inline text\n' +
				'</mark>\n',
			);
		});
		await t.test("correctly handles default-block elements", async () => {
			await assertRenders(
				<ul _="|">
					<li>first item</li>
					<li>second item</li>
				</ul>,
				'<ul>\n' +
				'	<li>first item</li>\n' +
				'	<li>second item</li>\n' +
				'</ul>\n',
			);
		});
	});

	it("makes empty elements unaffected by ~=|", async t => {
		await t.test("correctly handles non-void elements", async () => {
			await assertAllRender(
				[
					<html/>,
					<html _="~" />,
					<html _="=" />,
					<html _="|" />,
				],
				'<html></html>\n',
			);
		});
		await t.test("correctly handles void elements", async () => {
			await assertAllRender(
				[
					<br/>,
					<br _="~" />,
					<br _="=" />,
					<br _="|" />,
				],
				'<br/>\n',
			);
		});
	});

	it("exhibits correct behavior for the ^ sigil", async t => {
		await t.test("correctly handles one attribute", async () => {
			await assertRenders(
				<a href="#">back to home</a>,
				'<a href="#">back to home</a>\n',
			);
			await assertRenders(
				<a _="^" href="#">back to home</a>,
				'<a\n' +
				'	href="#"\n' +
				'>back to home</a>\n',
			);
		});
		await t.test("correctly handles multiple attributes", async () => {
			await assertRenders(
				<input required type="checkbox" />,
				'<input required type="checkbox" />\n',
			);
			await assertRenders(
				<input _="^" required type="checkbox" />,
				'<input\n' +
				'	required\n' +
				'	type="checkbox"\n' +
				'/>\n',
			);
		});
	});

	it("makes no-attribute elements unaffected by ^", async t => {
		await t.test("correctly handles nonempty elements", async () => {
			await assertAllRender(
				[
					<b>something attributeless</b>,
					<b hidden={false}>something attributeless</b>,
					<b _="^">something attributeless</b>,
					<b _="^" hidden={false}>something attributeless</b>,
				],
				'<b>something attributeless</b>\n',
			);
		});
		await t.test("correctly handles empty non-void elements", async () => {
			await assertAllRender(
				[
					<html/>,
					<html hidden={false} />,
					<html _="^" />,
					<html _="^" hidden={false} />,
				],
				'<html></html>\n',
			);
		});
		await t.test("correctly handles void elements", async () => {
			await assertAllRender(
				[
					<br/>,
					<br hidden={false} />,
					<br _="^" />,
					<br _="^" hidden={false} />,
				],
				'<br/>\n',
			);
		});
	});

	it("correctly combines ~=| with ^", async t => {
		await t.test("correctly combines ~ with ^", async () => {
			await assertAllRender(
				[
					<kbd _="~^" contenteditable>
						<kbd>Ctrl</kbd>+<kbd>N</kbd>
					</kbd>,
					<kbd _="^~" contenteditable>
						<kbd>Ctrl</kbd>+<kbd>N</kbd>
					</kbd>,
				],
				'<kbd\n' +
				'	contenteditable\n' +
				'><kbd>Ctrl</kbd>+<kbd>N</kbd></kbd>\n',
			);
		});
		await t.test("correctly combines = with ^", async () => {
			await assertAllRender(
				[
					<kbd _="=^" contenteditable>
						<kbd>Ctrl</kbd>+<kbd>N</kbd>
					</kbd>,
					<kbd _="^=" contenteditable>
						<kbd>Ctrl</kbd>+<kbd>N</kbd>
					</kbd>,
				],
				'<kbd\n' +
				'	contenteditable\n' +
				'>\n' +
				'	<kbd>Ctrl</kbd>+<kbd>N</kbd>\n' +
				'</kbd>\n',
			);
		});
		await t.test("correctly combines | with ^", async () => {
			await assertAllRender(
				[
					<kbd _="|^" contenteditable>
						<kbd>Ctrl</kbd>+<kbd>N</kbd>
					</kbd>,
					<kbd _="^|" contenteditable>
						<kbd>Ctrl</kbd>+<kbd>N</kbd>
					</kbd>,
				],
				'<kbd\n' +
				'	contenteditable\n' +
				'>\n' +
				'	<kbd>Ctrl</kbd>\n' +
				'	+\n' +
				'	<kbd>N</kbd>\n' +
				'</kbd>\n',
			);
		});
	});

	it("exhibits correct behavior for the <> sigils", async t => {
		await t.test("correctly handles lack of <> sigils", async () => {
			await assertRenders(
				<p _="~">
					this
					<em>is</em>
					a paragraph!
				</p>,
				'<p>this<em>is</em>a paragraph!</p>\n',
			);
		});
		await t.test("correctly handles the < sigil", async () => {
			await assertAllRender(
				[
					<p _="~">
						this
						{" "}<em>is</em>
						a paragraph!
					</p>,
					<p _="~">
						this
						<em _="<">is</em>
						a paragraph!
					</p>,
				],
				'<p>this <em>is</em>a paragraph!</p>\n',
			);
		});
		await t.test("correctly handles the > sigil", async () => {
			await assertAllRender(
				[
					<p _="~">
						this
						<em>is</em>{" "}
						a paragraph!
					</p>,
					<p _="~">
						this
						<em _=">">is</em>
						a paragraph!
					</p>,
				],
				'<p>this<em>is</em> a paragraph!</p>\n',
			);
		});
		await t.test("correctly handles them both at once", async () => {
			await assertAllRender(
				[
					<p _="~">
						this
						{" "}<em>is</em>{" "}
						a paragraph!
					</p>,
					<p _="~">
						this
						<em _="<>">is</em>
						a paragraph!
					</p>,
					<p _="~">
						this
						<em _="><">is</em>
						a paragraph!
					</p>,
				],
				'<p>this <em>is</em> a paragraph!</p>\n',
			);
		});
	});

	it("exhibits correct behavior for the {} sigils", async t => {
		await t.test("correctly handles lack of {} sigils", async () => {
			await assertRenders(
				<code>tight</code>,
				'<code>tight</code>\n',
			);
		});
		await t.test("correctly handles the { sigil", async () => {
			await assertAllRender(
				[
					<code>
						{" "}
						left loose, right tight
					</code>,
					<code _="{">
						left loose, right tight
					</code>,
				],
				'<code> left loose, right tight</code>\n',
			);
		});
		await t.test("correctly handles the } sigil", async () => {
			await assertAllRender(
				[
					<code>
						left tight, right loose
						{" "}
					</code>,
					<code _="}">
						left tight, right loose
					</code>,
				],
				'<code>left tight, right loose </code>\n',
			);
		});
		await t.test("correctly handles them both at once", async () => {
			await assertAllRender(
				[
					<code>
						{" "}
						loose
						{" "}
					</code>,
					<code _="{}">
						loose
					</code>,
					<code _="}{">
						loose
					</code>,
				],
				'<code> loose </code>\n',
			);
		});
	});

	it("doesn't add extra spaces from {} when indented", async t => {
		await t.test("ignores { after an indent", async () => {
			await assertAllRender(
				[
					<code _="|">no difference</code>,
					<code _="|{">no difference</code>,
				],
				'<code>\n' +
				'	no difference\n' +
				'</code>\n',
			);
		});
		await t.test("ignores } before a newline", async () => {
			await assertAllRender(
				[
					<code _="|">no difference</code>,
					<code _="|}">no difference</code>,
				],
				'<code>\n' +
				'	no difference\n' +
				'</code>\n',
			);
		});
	});

	it("exhibits correct behavior for the $ sigil", async t => {
		await t.test("correctly handles nonempty elements", async () => {
			await assertRenders(
				<p _="=">
					this word is so <strong _="$">important</strong>
					that I need a line break after it!
				</p>,
				'<p>\n' +
				'	this word is so <strong>important</strong>\n' +
				'	that I need a line break after it!\n' +
				'</p>\n',
			);
		});
		await t.test("correctly handles void elements", async () => {
			await assertRenders(
				<p _="=">
					this br element has<br _="$" />
					a line break after it
				</p>,
				'<p>\n' +
				'	this br element has<br/>\n' +
				'	a line break after it\n' +
				'</p>\n',
			);
		});
		await t.test("correctly handles a 'lone line break'", async () => {
			await assertAllRender(
				[
					<p _="|">
						{"these are manual line breaks"}
						{"in my lovely paragraph"}
					</p>,
					<p _="=">
						these are manual line breaks<_ _="$" />
						in my lovely paragraph
					</p>,
				],
				'<p>\n' +
				'	these are manual line breaks\n' +
				'	in my lovely paragraph\n' +
				'</p>\n',
			);
		});
	});

	it("behaves semideterministically for conflicting sigils", async t => {
		const expected = {
			"~": (
				'<form><input/><input/></form>\n'
			),
			"=": (
				'<form>\n' +
				'	<input/><input/>\n' +
				'</form>\n'
			),
			"|": (
				'<form>\n' +
				'	<input/>\n' +
				'	<input/>\n' +
				'</form>\n'
			),
		} as const;
		await t.test("when ~ conflicts with =", async () => {
			await assertAllRenderOneOf(
				[
					<TestForm annotation="~=" />,
					<TestForm annotation="=~" />,
				],
				[expected["~"], expected["="]],
			);
		});
		await t.test("when = conflicts with |", async () => {
			await assertAllRenderOneOf(
				[
					<TestForm annotation="=|" />,
					<TestForm annotation="|=" />,
				],
				[expected["="], expected["|"]],
			);
		});
		await t.test("when | conflicts with ~", async () => {
			await assertAllRenderOneOf(
				[
					<TestForm annotation="|~" />,
					<TestForm annotation="~|" />,
				],
				[expected["|"], expected["~"]],
			);
		});
	});

	it("ensures sigils are idempotent", async t => {
		await t.test("ensures ~ is idempotent", async () => {
			await assertAllRender(
				[
					<form _="~">
						<input type="number" />
						<input type="text" />
					</form>,
					<form _="~~">
						<input type="number" />
						<input type="text" />
					</form>,
				],
				'<form><input type="number" /><input type="text" /></form>\n',
			);
		});
		await t.test("ensures = is idempotent", async () => {
			await assertAllRender(
				[
					<form _="=">
						<input type="number" />
						<input type="text" />
					</form>,
					<form _="==">
						<input type="number" />
						<input type="text" />
					</form>,
				],
				'<form>\n' +
				'	<input type="number" /><input type="text" />\n' +
				'</form>\n',
			);
		});
		await t.test("ensures | is idempotent", async () => {
			await assertAllRender(
				[
					<form _="|">
						<input type="number" />
						<input type="text" />
					</form>,
					<form _="||">
						<input type="number" />
						<input type="text" />
					</form>,
				],
				'<form>\n' +
				'	<input type="number" />\n' +
				'	<input type="text" />\n' +
				'</form>\n',
			);
		});
		await t.test("ensures ^ is idempotent", async () => {
			await assertAllRender(
				[
					<input _="^" type="datetime-local" />,
					<input _="^^" type="datetime-local" />,
				],
				'<input\n' +
				'	type="datetime-local"\n' +
				'/>\n',
			);
		});
		await t.test("ensures < and > are idempotent", async () => {
			await assertAllRender(
				[
					<blockquote _="=">
						press
						<kbd _="<>">F</kbd>
						to pay respects
					</blockquote>,
					<blockquote _="=">
						press
						<kbd _="<<>>">F</kbd>
						to pay respects
					</blockquote>,
				],
				'<blockquote>\n' +
				'	press <kbd>F</kbd> to pay respects\n' +
				'</blockquote>\n',
			);
		});
		await t.test("ensures { and } are idempotent", async () => {
			await assertAllRender(
				[
					<code _="{}">loose</code>,
					<code _="{{}}">loose</code>,
				],
				'<code> loose </code>\n',
			);
		});
		await t.test("ensures $ is idempotent", async () => {
			await assertAllRender(
				[
					<label _="=">
						<input _="$" type="text" />
						enter your name
					</label>,
					<label _="=">
						<input _="$$" type="text" />
						enter your name
					</label>,
				],
				'<label>\n' +
				'	<input type="text" />\n' +
				'	enter your name\n' +
				'</label>\n',
			);
		});
	});
});
