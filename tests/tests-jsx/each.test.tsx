import assert                 from "node:assert/strict";
import { describe, it, mock } from "node:test";
import Lux, { Each }          from "@lux/luxscript";
import { assertAllRender,
         assertRenders }      from "../helpers/asserts.ts";



describe("<Each/>", () => {
	it("correctly calls the template function n times", async t => {
		const fn = ({ it }: { "it": number }) => it;
		await t.test("n = 0", async () => {
			const fnMock = mock.fn(fn);
			await assertRenders(
				<Each in={[]}>{fnMock}</Each>,
				'\n',
			);
			assert.equal(fnMock.mock.callCount(), 0);
			mock.reset();
		});
		await t.test("n = 1", async () => {
			const fnMock = mock.fn(fn);
			await assertRenders(
				<Each in={[2]}>{fnMock}</Each>,
				'2\n',
			);
			assert.equal(fnMock.mock.callCount(), 1);
			mock.reset();
		});
		await t.test("n = 4", async () => {
			const fnMock = mock.fn(fn);
			await assertRenders(
				<Each in={[2, 3, 5, 7]}>{fnMock}</Each>,
				'2\n' +
				'3\n' +
				'5\n' +
				'7\n',
			);
			assert.equal(fnMock.mock.callCount(), 4);
			mock.reset();
		});
	});

	it("correctly renders any iterable", async t => {
		const emptyIterables = [
			[],
			new Set<never>(),
			{
				[Symbol.iterator]: function*() {},
			},
		] as const;
		const demptyIterables = [
			[2, 3, 5, 7],
			new Set([2, 3, 5, 7, 5, 3, 2]),
			{
				[Symbol.iterator]: function*() {
					yield 2;
					yield 3;
					yield 5;
					yield 7;
				},
			},
		] as const;
		await t.test("empty", async () => {
			await assertAllRender(
				emptyIterables.map(iterable => (
					<Each in={iterable}>{({ it }) => it}</Each>
				)),
				'\n',
			);
		});
		await t.test("nonempty", async () => {
			await assertAllRender(
				demptyIterables.map(iterable => (
					<Each in={iterable}>{({ it }) => it}</Each>
				)),
				'2\n' +
				'3\n' +
				'5\n' +
				'7\n',
			);
		});
	});

	it("correctly exposes the `index` property", async t => {
		await t.test("1 item", async () => {
			await assertRenders(
				<Each in={[9]}>{({ index }) => index}</Each>,
				'0\n',
			);
		});
		await t.test("4 items", async () => {
			await assertRenders(
				<Each in={[9, 9, 9, 9]}>{({ index }) => index}</Each>,
				'0\n' +
				'1\n' +
				'2\n' +
				'3\n',
			);
		});
	});

	it("correctly exposes the `count` property", async t => {
		await t.test("1 item", async () => {
			await assertRenders(
				<Each in={["w"]}>{({ it, index, count }) => (
					`${it}: item ${index} of ${count}`
				)}</Each>,
				'w: item 0 of 1\n',
			);
		});
		await t.test("4 items", async () => {
			await assertRenders(
				<Each in={["w", "x", "y", "z"]}>{({ it, index, count }) => (
					`${it}: item ${index} of ${count}`
				)}</Each>,
				'w: item 0 of 4\n' +
				'x: item 1 of 4\n' +
				'y: item 2 of 4\n' +
				'z: item 3 of 4\n',
			);
		});
	});

	it("correctly exposes the `first` property", async t => {
		await t.test("1 item", async () => {
			await assertRenders(
				<Each in={[9]}>{({ first }) => (
					first ? "first" : "nonfirst"
				)}</Each>,
				'first\n',
			);
		});
		await t.test("4 items", async () => {
			await assertRenders(
				<Each in={[9, 9, 9, 9]}>{({ first }) => (
					first ? "first" : "nonfirst"
				)}</Each>,
				'first\n' +
				'nonfirst\n' +
				'nonfirst\n' +
				'nonfirst\n',
			);
		});
	});

	it("correctly exposes the `last` property", async t => {
		await t.test("1 item", async () => {
			await assertRenders(
				<Each in={[9]}>{({ last }) => (
					last ? "last" : "nonlast"
				)}</Each>,
				'last\n',
			);
		});
		await t.test("4 items", async () => {
			await assertRenders(
				<Each in={[9, 9, 9, 9]}>{({ last }) => (
					last ? "last" : "nonlast"
				)}</Each>,
				'nonlast\n' +
				'nonlast\n' +
				'nonlast\n' +
				'last\n',
			);
		});
	});

	it("correctly exposes the `even` property", async t => {
		await t.test("1 item (0 is even)", async () => {
			await assertRenders(
				<Each in={[9]}>{({ even }) => (
					even ? "even" : "dëven"
				)}</Each>,
				'even\n',
			);
		});
		await t.test("4 items", async () => {
			await assertRenders(
				<Each in={[9, 9, 9, 9]}>{({ even }) => (
					even ? "even" : "dëven"
				)}</Each>,
				'even\n' +
				'dëven\n' +
				'even\n' +
				'dëven\n',
			);
		});
	});

	it("correctly exposes the `odd` property", async t => {
		await t.test("1 item (0 is still even)", async () => {
			await assertRenders(
				<Each in={[9]}>{({ odd }) => (
					odd ? "odd" : "dödd"
				)}</Each>,
				'dödd\n',
			);
		});
		await t.test("4 items", async () => {
			await assertRenders(
				<Each in={[9, 9, 9, 9]}>{({ odd }) => (
					odd ? "odd" : "dödd"
				)}</Each>,
				'dödd\n' +
				'odd\n' +
				'dödd\n' +
				'odd\n',
			);
		});
	});
});
