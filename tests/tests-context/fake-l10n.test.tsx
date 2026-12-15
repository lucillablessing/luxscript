import { describe, it }          from "node:test";
import Lux                       from "@lux/luxscript";
import { FakeLocalizedCheckbox } from "../components/context.tsx";
import { assertRenders }         from "../helpers/asserts.ts";
import { FakeL10nContextLayer }  from "../helpers/contexts.ts";
import { de, en }                from "../helpers/misc.ts";



describe("FakeL10nContext", () => {
	it("can pass basic values", async t => {
		await t.test("value = en", async () => {
			await assertRenders(
				<FakeL10nContextLayer value={{ "l10n": en }}>
					<FakeLocalizedCheckbox/>
					<FakeLocalizedCheckbox checked />
				</FakeL10nContextLayer>,
				'<label><input type="checkbox" /> Off</label>\n' +
				'<label><input checked type="checkbox" /> On</label>\n',
			);
		});
		await t.test("value = de", async () => {
			await assertRenders(
				<FakeL10nContextLayer value={{ "l10n": de }}>
					<FakeLocalizedCheckbox/>
					<FakeLocalizedCheckbox checked />
				</FakeL10nContextLayer>,
				'<label><input type="checkbox" /> Aus</label>\n' +
				'<label><input checked type="checkbox" /> An</label>\n',
			);
		});
	});

	it("can pass values through nodes", async t => {
		await t.test("value = en", async () => {
			await assertRenders(
				<FakeL10nContextLayer value={{ "l10n": en }}>
					<html>
						<body>
							<form>
								<fieldset>
									<FakeLocalizedCheckbox _="^" />
									<FakeLocalizedCheckbox _="^" checked />
								</fieldset>
							</form>
						</body>
					</html>
				</FakeL10nContextLayer>,
				'<html>\n' +
				'	<body>\n' +
				'		<form>\n' +
				'			<fieldset>\n' +
				'				<label><input\n' +
				'					type="checkbox"\n' +
				'				/> Off</label>\n' +
				'				<label><input\n' +
				'					checked\n' +
				'					type="checkbox"\n' +
				'				/> On</label>\n' +
				'			</fieldset>\n' +
				'		</form>\n' +
				'	</body>\n' +
				'</html>\n'
			);
		});
		await t.test("value = de", async () => {
			await assertRenders(
				<FakeL10nContextLayer value={{ "l10n": de }}>
					<html>
						<body>
							<form>
								<fieldset>
									<FakeLocalizedCheckbox _="^" />
									<FakeLocalizedCheckbox _="^" checked />
								</fieldset>
							</form>
						</body>
					</html>
				</FakeL10nContextLayer>,
				'<html>\n' +
				'	<body>\n' +
				'		<form>\n' +
				'			<fieldset>\n' +
				'				<label><input\n' +
				'					type="checkbox"\n' +
				'				/> Aus</label>\n' +
				'				<label><input\n' +
				'					checked\n' +
				'					type="checkbox"\n' +
				'				/> An</label>\n' +
				'			</fieldset>\n' +
				'		</form>\n' +
				'	</body>\n' +
				'</html>\n'
			);
		});
	});
});
