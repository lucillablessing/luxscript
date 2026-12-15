import { describe, it }         from "node:test";
import Lux, { Doctype }         from "@lux/luxscript";
import { assertAllFailToRender,
         assertAllRender,
         assertFailsToRender,
         assertRenders }        from "../helpers/asserts.ts";



describe("<Doctype/>", () => {
	it("correctly renders", async t => {
		await t.test("renders a default doctype", async () => {
			await assertRenders(
				<Doctype/>,
				'<!DOCTYPE html>\n',
			);
		});
		await t.test("renders a custom doctype", async () => {
			await assertRenders(
				<Doctype is="HTML" />,
				'<!DOCTYPE HTML>\n',
			);
		});
	});

	it("correctly tests doctype validity", async t => {
		const validDoctypes = [
			"html",
			"HTML",
			"Html",
			"hTmL",
			" html ",
			"\thtML\t",
			"\r\nHtmL\t ",
		] as const;
		const invalidDoctypes = [
			"",
			"xml",
			"xhtml",
			"html SYSTEM 'about:legacy-compat'",
			"html PUBLIC '-//W3C//DTD XHTML 1.0 Transitional//EN' 'http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd'",
		] as const;
		for (const doctype of validDoctypes) {
			const description = `accepts ${JSON.stringify(doctype)}`;
			const expected = `<!DOCTYPE ${doctype.trim()}>\n`;
			await t.test(description, async () => {
				await assertRenders(
					<Doctype is={doctype} />,
					expected,
				);
			});
		}
		for (const doctype of invalidDoctypes) {
			const description = `rejects ${JSON.stringify(doctype)}`;
			await t.test(description, async () => {
				await assertFailsToRender(
					<Doctype is={doctype} />,
					{ "code": "invalidDoctype" },
				);
			});
		}
	});

	it("ignores all attributes and directives", async () => {
		await assertAllRender(
			[
				<Doctype/>,
				// @ts-expect-error
				<Doctype id="nothing" />,
				// @ts-expect-error
				<Doctype class="nothing" />,
				// @ts-expect-error
				<Doctype $$="nothing" />,
				// @ts-expect-error
				<Doctype disabled />,
				// @ts-expect-error
				<Doctype href="#" src="/bogus.txt" />,
				<Doctype _="~" />,
				<Doctype _="|" />,
				<Doctype _="#id" />,
				<Doctype _=".class" />,
				<Doctype _=".class0.class1" />,
				<Doctype _="#id.class" />,
				<Doctype _=".class#id" />,
				<Doctype _="~.class#id" />,
				<Doctype _=".class#id~" />,
				<Doctype class:list="nothing" />,
				<Doctype class:list={["nothing"]} />,
				<Doctype class:list={{ "nothing": true }} />,
				<Doctype style:set={{ "color": "red" }} />,
				<Doctype _="*+++" />,
			],
			'<!DOCTYPE html>\n',
		);
	});

	it("scrutinizes children correctly", async t => {
		await t.test("rejects non-empty children", async () => {
			await assertAllFailToRender(
				[
					// @ts-expect-error
					<Doctype>hi!</Doctype>,
					// @ts-expect-error
					<Doctype><></></Doctype>,
					// @ts-expect-error
					<Doctype><p>hi!</p></Doctype>,
					// @ts-expect-error
					<Doctype><Doctype/></Doctype>,
				],
				{ "code": "childrenInDoctype" },
			);
		});
		await t.test("ignores empty children", async () => {
			await assertAllRender(
				[
					<Doctype></Doctype>,
					<Doctype>{undefined}</Doctype>,
					<Doctype>{null}</Doctype>,
					<Doctype>{false}</Doctype>,
					<Doctype>{true}</Doctype>,
					<Doctype>{"" as const}</Doctype>,
					<Doctype>{[]}</Doctype>,
					<Doctype>{["", false, true]}</Doctype>,
				],
				'<!DOCTYPE html>\n',
			);
		});
	});
});
