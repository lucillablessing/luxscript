import { describe, it }   from "node:test";
import Lux, { Else, If }  from "@lux/luxscript";
import { assertAllRender,
         assertRenders }  from "../helpers/asserts.ts";



describe("<If/> and <Else/>", () => {
	const truthies = [
		true,
		1,
		1n,
		"dempty",
		{},
		[],
		Symbol(),
		new Set(),
		Promise.resolve(),
		() => {},
	] as const;
	const falsies = [
		false,
		0,
		-0,
		0n,
		"",
		undefined,
		null,
		NaN,
	] as const;

	it("correctly renders with a `true` prop", async t => {
		await t.test("when truthy, renders non-<Else/>", async () => {
			await assertAllRender(
				truthies.map(truthy => <If true={truthy}>hi!</If>),
				'hi!\n',
			);
		});
		await t.test("when falsy, doesn't render non-<Else/>", async () => {
			await assertAllRender(
				falsies.map(falsy => <If true={falsy}>hi!</If>),
				'\n',
			);
		});
		await t.test("when truthy, doesn't render <Else/>", async () => {
			await assertAllRender(
				truthies.map(truthy => (
					<If true={truthy}>
						<Else>hi!</Else>
					</If>
				)),
				'\n',
			);
		});
		await t.test("when falsy, renders <Else/>", async () => {
			await assertAllRender(
				falsies.map(falsy => (
					<If true={falsy}>
						<Else>hi!</Else>
					</If>
				)),
				'hi!\n',
			);
		});
	});

	it("correctly renders with a `false` prop", async t => {
		await t.test("when falsy, renders non-<Else/>", async () => {
			await assertAllRender(
				falsies.map(falsy => <If false={falsy}>hi!</If>),
				'hi!\n',
			);
		});
		await t.test("when truthy, doesn't render non-<Else/>", async () => {
			await assertAllRender(
				truthies.map(truthy => <If false={truthy}>hi!</If>),
				'\n',
			);
		});
		await t.test("when falsy, doesn't render <Else/>", async () => {
			await assertAllRender(
				falsies.map(falsy => (
					<If false={falsy}>
						<Else>hi!</Else>
					</If>
				)),
				'\n',
			);
		});
		await t.test("when truthy, renders <Else/>", async () => {
			await assertAllRender(
				truthies.map(truthy => (
					<If false={truthy}>
						<Else>hi!</Else>
					</If>
				)),
				'hi!\n',
			);
		});
	});

	it("correctly renders with both `true` and `false` props", async t => {
		await t.test("both good, renders non-<Else/>", async () => {
			await assertAllRender(
				truthies.flatMap(truthy => (
					falsies.map(falsy => (
						<If true={truthy} false={falsy}>hi!</If>
					))
				)),
				'hi!\n',
			);
		});
		await t.test("false bad, doesn't render non-<Else/>", async () => {
			await assertAllRender(
				truthies.flatMap(truthy => (
					truthies.map(alsoTruthy => (
						<If true={truthy} false={alsoTruthy}>hi!</If>
					))
				)),
				'\n',
			);
		});
		await t.test("true bad, doesn't render non-<Else/>", async () => {
			await assertAllRender(
				falsies.flatMap(falsy => (
					falsies.map(alsoFalsy => (
						<If true={falsy} false={alsoFalsy}>hi!</If>
					))
				)),
				'\n',
			);
		});
		await t.test("both bad, doesn't render non-<Else/>", async () => {
			await assertAllRender(
				falsies.flatMap(falsy => (
					truthies.map(truthy => (
						<If true={falsy} false={truthy}>hi!</If>
					))
				)),
				'\n',
			);
		});
		await t.test("both good, doesn't render <Else/>", async () => {
			await assertAllRender(
				truthies.flatMap(truthy => (
					falsies.map(falsy => (
						<If true={truthy} false={falsy}>
							<Else>hi!</Else>
						</If>
					))
				)),
				'\n',
			);
		});
		await t.test("false bad, renders <Else/>", async () => {
			await assertAllRender(
				truthies.flatMap(truthy => (
					truthies.map(alsoTruthy => (
						<If true={truthy} false={alsoTruthy}>
							<Else>hi!</Else>
						</If>
					))
				)),
				'hi!\n',
			);
		});
		await t.test("true bad, renders <Else/>", async () => {
			await assertAllRender(
				falsies.flatMap(falsy => (
					falsies.map(alsoFalsy => (
						<If true={falsy} false={alsoFalsy}>
							<Else>hi!</Else>
						</If>
					))
				)),
				'hi!\n',
			);
		});
		await t.test("both bad, renders <Else/>", async () => {
			await assertAllRender(
				falsies.flatMap(falsy => (
					truthies.map(truthy => (
						<If true={falsy} false={truthy}>
							<Else>hi!</Else>
						</If>
					))
				)),
				'hi!\n',
			);
		});
	});

	it("correctly renders without any props", async t => {
		await t.test("renders non-<Else/>", async () => {
			await assertRenders(
				<If>hi!</If>,
				'hi!\n',
			);
		});
		await t.test("doesn't render <Else/>", async () => {
			await assertRenders(
				<If><Else>hi!</Else></If>,
				'\n',
			);
		});
	});

	it("allows <Else/> nodes anywhere on the top level", async t => {
		await t.test("renders <Else/> at the end", async () => {
			await assertRenders(
				<If false>
					this stuff won't be rendered,
					<b>not even one bit!</b>
					all of it is invisible!
					<Else>only this will show up!</Else>
				</If>,
				'only this will show up!\n',
			);
		});
		await t.test("skips <Else/> at the end", async () => {
			await assertRenders(
				<If true>
					this stuff won't be rendered,
					<b>not even one bit!</b>
					all of it is invisible!
					<Else>only this will show up!</Else>
				</If>,
				'this stuff won\'t be rendered,\n' +
				'<b>not even one bit!</b>\n' +
				'all of it is invisible!\n',
			);
		});
		await t.test("renders <Else/> at the beginning", async () => {
			await assertRenders(
				<If false>
					<Else>I'm at the start this time!</Else>
					you won't see any of this,
					<em>I promise thee!</em>
				</If>,
				'I\'m at the start this time!\n',
			);
		});
		await t.test("skips <Else/> at the beginning", async () => {
			await assertRenders(
				<If true>
					<Else>I'm at the start this time!</Else>
					you won't see any of this,
					<em>I promise thee!</em>
				</If>,
				'you won\'t see any of this,\n' +
				'<em>I promise thee!</em>\n',
			);
		});
		await t.test("renders <Else/> in the middle", async () => {
			await assertRenders(
				<If false>
					this is invisible...
					<Else>I'm in the middle this time!</Else>
					this is invisible...
					<br/>
				</If>,
				'I\'m in the middle this time!\n',
			);
		});
		await t.test("skips <Else/> in the middle", async () => {
			await assertRenders(
				<If true>
					this is invisible...
					<Else>I'm in the middle this time!</Else>
					this is invisible...
					<br/>
				</If>,
				'this is invisible...\n' +
				'this is invisible...\n' +
				'<br/>\n',
			);
		});
		await t.test("renders multiple <Else/> nodes", async () => {
			await assertRenders(
				<If false>
					<Else>an Else node here,</Else>
					nothing in between,
					<Else>an Else node there,</Else>
					nothing to be seen!
					<Else>an Else node everywhere!</Else>
				</If>,
				'an Else node here,\n' +
				'an Else node there,\n' +
				'an Else node everywhere!\n',
			);
		});
		await t.test("skips multiple <Else/> nodes", async () => {
			await assertRenders(
				<If true>
					<Else>an Else node here,</Else>
					nothing in between,
					<Else>an Else node there,</Else>
					nothing to be seen!
					<Else>an Else node everywhere!</Else>
				</If>,
				'nothing in between,\n' +
				'nothing to be seen!\n',
			);
		});
		await t.test("doesn't render nested <Else/> nodes", async () => {
			await assertRenders(
				<If false>
					<html>
						<Else>I won't be picked up</Else>
					</html>
				</If>,
				'\n',
			);
		});
		await t.test("doesn't skip nested <Else/> nodes", async () => {
			await assertRenders(
				<If true>
					<html>
						<Else>I won't be picked up</Else>
					</html>
				</If>,
				'<html>\n' +
				'	I won\'t be picked up\n' +
				'</html>\n',
			);
		});
		await t.test("<Else/> acts like <></> outside <If/>", async () => {
			await assertRenders(
				<Else>
					<html>
						<Else>
							<body>nothing happening here!</body>
						</Else>
					</html>
				</Else>,
				'<html>\n' +
				'	<body>nothing happening here!</body>\n' +
				'</html>\n',
			);
		});
	});
});
