import assert                 from "node:assert/strict";
import { describe, it }       from "node:test";
import Lux                    from "luxscript";
import { assertFailsToRender,
         assertRenders }      from "../asserts.ts";
import { FormIdFieldset,
         FormIdInput,
         FormWithId }         from "../components.ts";



describe("luxscript context example: FormIdContext", () => {
	it("renders a form", async () => {
		await assertRenders(
			<FormWithId id="my-beautiful-form">
				<FormIdFieldset>
					<FormIdInput type="checkbox" />
					<FormIdInput type="text" />
				</FormIdFieldset>
			</FormWithId>,
			'<form id="my-beautiful-form">\n' +
			'	<fieldset form="my-beautiful-form">\n' +
			'		<input form="my-beautiful-form" type="checkbox" />\n' +
			'		<input form="my-beautiful-form" type="text" />\n' +
			'	</fieldset>\n' +
			'</form>\n',
		);
	});

	it("fails to render outside a context", async () => {
		await assertFailsToRender(
			<FormIdInput type="text" />,
			error => {
				assert(typeof error === "object");
				assert.partialDeepStrictEqual(
					{ ...error },
					{
						"code":    "contextNotProvided",
						"details": {
							"contextName": "FormIdContext",
						},
					},
				);
				return true;
			},
		);
	});
});
