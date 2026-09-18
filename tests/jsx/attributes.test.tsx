import { describe, it }         from "node:test";
import Lux                      from "luxscript";
import { assertAllFailToRender,
         assertAllRender,
         assertRenders }        from "../asserts.ts";



describe("luxscript rendering", () => {
	it("sorts attributes (mostly) alphabetically", async t => {
		await t.test("sorts 'src' before 'type'", async () => {
			await assertAllRender(
				[
					<script src="/script.js" type="module"></script>,
					<script type="module" src="/script.js"></script>,
				],
				'<script src="/script.js" type="module"></script>\n',
			);
		});
		await t.test("sorts 'checked', 'disabled', 'required'", async () => {
			await assertAllRender(
				[
					<input checked disabled required />,
					<input checked required disabled />,
					<input disabled checked required />,
					<input disabled required checked />,
					<input required checked disabled />,
					<input required disabled checked />,
				],
				'<input checked disabled required />\n',
			);
		});
	});

	it("sorts some attributes specially", async t => {
		await t.test("sorts 'id' first", async () => {
			await assertAllRender(
				[
					<a id="home-link" href="/index.html">Back to home</a>,
					<a href="/index.html" id="home-link">Back to home</a>,
				],
				'<a id="home-link" href="/index.html">Back to home</a>\n',
			);
		});
		await t.test("sorts 'class' first, but after 'id'", async () => {
			await assertAllRender(
				[
					<input class="purple" checked />,
					<input checked class="purple" />,
				],
				'<input class="purple" checked />\n',
			);
			await assertAllRender(
				[
					<input id="the-checkbox" class="purple" checked />,
					<input class="purple" id="the-checkbox" checked />,
				],
				'<input id="the-checkbox" class="purple" checked />\n',
			);
		});
		await t.test("sorts 'name' before 'content'", async () => {
			await assertAllRender(
				[
					<meta name="author" content="Lucilla" />,
					<meta content="Lucilla" name="author" />,
				],
				'<meta name="author" content="Lucilla" />\n',
			);
		});
		await t.test("sorts 'width' before 'height'", async () => {
			await assertAllRender(
				[
					<iframe width="512" height="256"></iframe>,
					<iframe height="256" width="512"></iframe>,
				],
				'<iframe width="512" height="256"></iframe>\n',
			);
		});
		await t.test("sorts 'data-*' attributes last", async () => {
			await assertAllRender(
				[
					<button type="button" data-fluff="*">Click me</button>,
					<button data-fluff="*" type="button">Click me</button>,
				],
				'<button type="button" data-fluff="*">Click me</button>\n',
			);
		});
		await t.test("sorts 'aria-*' right before 'data-*'", async () => {
			await assertAllRender(
				[
					<button type="button" aria-label="Close">
						<img src="/close-icon.svg" />
					</button>,
					<button aria-label="Close" type="button">
						<img src="/close-icon.svg" />
					</button>,
				],
				'<button type="button" aria-label="Close">\n' +
				'	<img src="/close-icon.svg" />\n' +
				'</button>\n',
			);
			await assertAllRender(
				[
					<button type="button" aria-label="Close" data-fluff="*">
						<img src="/close-icon.svg" />
					</button>,
					<button type="button" data-fluff="*" aria-label="Close">
						<img src="/close-icon.svg" />
					</button>,
				],
				'<button type="button" aria-label="Close" data-fluff="*">\n' +
				'	<img src="/close-icon.svg" />\n' +
				'</button>\n',
			);
		});
		await t.test("does the full sort order", async () => {
			await assertAllRender(
				[
					<button
						_="^"
						id="beautiful-button"
						class="ordinary-button"
						disabled
						type="submit"
						value="yes"
						aria-label="Submit"
						data-breach="will not happen, promise"
					>Click me</button>,
					<button
						_="^"
						data-breach="will not happen, promise"
						aria-label="Submit"
						value="yes"
						type="submit"
						disabled
						class="ordinary-button"
						id="beautiful-button"
					>Click me</button>,
				],
				'<button\n' +
				'	id="beautiful-button"\n' +
				'	class="ordinary-button"\n' +
				'	disabled\n' +
				'	type="submit"\n' +
				'	value="yes"\n' +
				'	aria-label="Submit"\n' +
				'	data-breach="will not happen, promise"\n' +
				'>Click me</button>\n',
			);
		});
	});

	it("correctly coerces and handles non-string attributes", async t => {
		await t.test("skips undefined, null, and false", async () => {
			await assertAllRender(
				[
					<button disabled={undefined}>nothing</button>,
					<button disabled={null}>nothing</button>,
					<button disabled={false}>nothing</button>,
				],
				'<button>nothing</button>\n',
			);
		});
		await t.test("renders true as a boolean attribute", async () => {
			await assertAllRender(
				[
					<button disabled={true}>disabled</button>,
					<button disabled>disabled</button>,
				],
				'<button disabled>disabled</button>\n',
			);
		});
		await t.test("renders empty string as an empty string", async () => {
			await assertRenders(
				<button disabled="">disabled</button>,
				'<button disabled="">disabled</button>\n',
			);
		});
		await t.test("renders numbers and bigints", async () => {
			await assertAllRender(
				[
					<iframe width="512" height="256"></iframe>,
					<iframe width={512} height={256}></iframe>,
					<iframe width={0x200} height={0x100}></iframe>,
					<iframe width={512n} height={256n}></iframe>,
				],
				'<iframe width="512" height="256"></iframe>\n',
			);
		});
		await t.test("fails on invalid types", async () => {
			await assertAllFailToRender(
				[
					<img src={Symbol()} />,
					<img src={() => {}} />,
					<img src={[]} />,
					<img src={{}} />,
					<img src={new Set()} />,
					<img src={Promise.resolve()} />,
				],
				{ "code": "primitivePropWrongType" },
			);
		});
	});

	it("correctly skips the `$$` attribute", async () => {
		await assertAllRender(
			[
				<iframe title="Do I have a $$ attribute?"></iframe>,
				<iframe title="Do I have a $$ attribute?" $$={true}></iframe>,
				<iframe title="Do I have a $$ attribute?" $$="yeah"></iframe>,
			],
			'<iframe title="Do I have a $$ attribute?"></iframe>\n',
		);
	});

	it("knows what attribute names are invalid", async t => {
		const badAttributeNames = [
			" ",
			"\0",
			"\t",
			"bad name",
			"i-have-a-/-in-me",
			"i-have-a->-in-me",
			"i-have-a-=-in-me",
			"i-have-a-'-in-me",
			"i-have-a-\"-in-me",
		] as const;
		await t.test("rejects invalid full attributes", async () => {
			await assertAllFailToRender(
				badAttributeNames.map(it => (
					<meta {...{ [it]: 1 }} />
				)),
				{ "code": "malformedPropName" },
			);
		});
		await t.test("rejects invalid boolean attributes", async () => {
			await assertAllFailToRender(
				badAttributeNames.map(it => (
					<meta {...{ [it]: true }} />
				)),
				{ "code": "malformedPropName" },
			);
		});
		await t.test("accepts omitted attributes", async () => {
			await assertAllRender(
				badAttributeNames.map(it => (
					<meta {...{ [it]: false }} />
				)),
				'<meta/>\n',
			);
		});
	});
});
