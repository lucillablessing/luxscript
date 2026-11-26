import { describe, it }         from "node:test";
import Lux, { _ }               from "luxscript";
import { assertAllFailToRender,
         assertAllRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("the `_` directive", () => {
	it("can handle a name and a sigil simultaneously", async t => {
		const slots     = ["#", "."]          as const;
		const names     = ["cool", "*"]       as const;
		const sigils    = ["~", "=", "|"]     as const;
		const positions = ["before", "after"] as const;
		const expectedShapes = {
			"~": (attributes: string) => (
				`<form ${attributes}><input/><input/></form>\n`
			),
			"=": (attributes: string) => (
				`<form ${attributes}>\n` +
				'	<input/><input/>\n' +
				'</form>\n'
			),
			"|": (attributes: string) => (
				`<form ${attributes}>\n` +
				'	<input/>\n' +
				'	<input/>\n' +
				'</form>\n'
			),
		} as const;
		const slotToAttributes = {
			"#": "id",
			".": "class",
		} as const;
		 for (const slot of slots) {
			for (const name of names) {
				for (const sigil of sigils) {
					for (const position of positions) {
						const description = (
							`slot ${slot}, ` +
							`name ${name}, ` +
							`sigil ${sigil}, ` +
							`position ${position}`
						);
						const annotation = (
							position === "before" ?
							`${sigil}${slot}${name}` :
							`${slot}${name}${sigil}`
						);
						const expectedName = (
							name === "*" ?
							"form" :
							name
						);
						const expected = expectedShapes[sigil](
							`${slotToAttributes[slot]}="${expectedName}"`,
						);
						await t.test(description, async () => {
							await assertRenders(
								<form _={annotation}>
									<input/>
									<input/>
								</form>,
								expected,
							);
						});
					}
				}
			}
		}
	});

	it("can handle two classes and a sigil simultaneously", async t => {
		const annotations = [
			"|.class0.class1",
			"|class0.class1",
			".class0.class1|",
			"class0.class1|",
		] as const;
		const expected = (
			'<h1 class="class0 class1">\n' +
			'	heading so grand it needs to be indented\n' +
			'</h1>\n'
		);
		for (const annotation of annotations) {
			await t.test(`annotation ${annotation}`, async () => {
				await assertRenders(
					<h1 _={annotation}>
						heading so grand it needs to be indented
					</h1>,
					expected,
				);
			});
		}
	});

	it("can handle an ID, a class, and a sigil simultaneously", async t => {
		const annotations = [
			"^#id.class",
			"^.class#id",
			"^class#id",
			"#id.class^",
			".class#id^",
			"class#id^",
		] as const;
		const expected = (
			'<h1\n' +
			'	id="id"\n' +
			'	class="class"\n' +
			'>heading so grand its attributes need to be splayed</h1>\n'
		);
		for (const annotation of annotations) {
			const description = `annotation ${annotation}`;
			await t.test(description, async () => {
				await assertRenders(
					<h1 _={annotation}>
						heading so grand its attributes need to be splayed
					</h1>,
					expected,
				);
			});
		}
	});

	it("can handle three sigils and a class simultaneously", async t => {
		const permutations = [
			"|^>",
			"|>^",
			"^|>",
			"^>|",
			">|^",
			">^|",
		] as const;
		const positions = [0, 1, 2, 3] as const;
		for (const permutation of permutations) {
			for (const position of positions) {
				const description = (
					`permutation ${permutation}, ` +
					`position ${position}`
				);
				const sigilsBefore = permutation.slice(0, position);
				const sigilsAfter  = permutation.slice(position);
				const annotation = `${sigilsBefore}class${sigilsAfter}`;
				await t.test(description, async () => {
					await assertRenders(
						<_ _="~">
							<b _={annotation}>bold</b>
							not bold
						</_>,
						'<b\n' +
						'	class="class"\n' +
						'>\n' +
						'	bold\n' +
						'</b> not bold\n',
					);
				});
			}
		}
	});

	it("can handle the same sigil on both sides", async t => {
		await t.test("can handle ~ on both sides", async () => {
			await assertRenders(
				<form _="~class~"><input/><input/></form>,
				'<form class="class"><input/><input/></form>\n',
			);
		});
		await t.test("can handle = on both sides", async () => {
			await assertRenders(
				<form _="=class="><input/><input/></form>,
				'<form class="class">\n' +
				'	<input/><input/>\n' +
				'</form>\n',
			);
		});
		await t.test("can handle | on both sides", async () => {
			await assertRenders(
				<form _="|class|"><input/><input/></form>,
				'<form class="class">\n' +
				'	<input/>\n' +
				'	<input/>\n' +
				'</form>\n',
			);
		});
		await t.test("can handle ^ on both sides", async () => {
			await assertRenders(
				<form _="^class^"></form>,
				'<form\n' +
				'	class="class"\n' +
				'></form>\n',
			);
		});
		await t.test("can handle < and > on both sides", async () => {
			await assertRenders(
				<p _="~">
					another
					<em _="<class<">word</em>
				</p>,
				'<p>another <em class="class">word</em></p>\n',
			);
			await assertRenders(
				<p _="~">
					<em _=">class>">another</em>
					word
				</p>,
				'<p><em class="class">another</em> word</p>\n',
			);
			await assertAllRender(
				[
					<p _="~">
						yet
						<em _="<class>">another</em>
						word
					</p>,
					<p _="~">
						yet
						<em _=">class<">another</em>
						word
					</p>,
				],
				'<p>yet <em class="class">another</em> word</p>\n',
			);
		});
		await t.test("can handle { and } on both sides", async () => {
			await assertRenders(
				<code _="{class{">space to my left</code>,
				'<code class="class"> space to my left</code>\n',
			);
			await assertRenders(
				<code _="}class}">space to my right</code>,
				'<code class="class">space to my right </code>\n',
			);
			await assertAllRender(
				[
					<code _="{class}">space to my both</code>,
					<code _="}class{">space to my both</code>,
				],
				'<code class="class"> space to my both </code>\n',
			);
		});
		await t.test("can handle $ on both sides", async () => {
			await assertRenders(
				<p _="=">
					line<br _="$class$" />
					break
				</p>,
				'<p>\n' +
				'	line<br class="class" />\n' +
				'	break\n' +
				'</p>\n',
			);
		});
	});

	it("errors on medial sigils", async () => {
		await assertAllFailToRender(
			[
				<main _="cla~ss" />,
				<main _="cla=ss" />,
				<main _="cla|ss" />,
				<main _="cla^ss" />,
				<main _="cla<ss" />,
				<main _="cla>ss" />,
				<main _="cla{ss" />,
				<main _="cla}ss" />,
				<main _="cla$ss" />,
				<main _=".class0~.class1" />,
				<main _="#id~.class" />,
			],
			{
				"code": "invalidResolvedName",
			},
		);
	});
});
