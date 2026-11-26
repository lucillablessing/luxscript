import assert                    from "node:assert/strict";
import { describe, it, mock }    from "node:test";
import Lux, { Renderer }         from "luxscript";
import { AnotherComponent,
         TestComponent,
         TestErrorComponent,
         TestThrowingComponent } from "../components/simple-components.tsx";



describe("Renderer.renderSite()", () => {
	it("transforms an object of nullary function components", async () => {
		assert.deepEqual(
			await Renderer.renderSite({
				"a": () => <a href="/">Back to home</a>,
				"p": () => <p>Hello there!</p>,
			}),
			{
				"a": '<a href="/">Back to home</a>\n',
				"p": '<p>Hello there!</p>\n',
			},
		);
	});

	it("applies settings to each component", async () => {
		assert.deepEqual(
			await Renderer.renderSite({
				"a": () => <a href="/">Back to home</a>,
				"p": () => <p>Hello there!</p>,
			}, { finalNewline: false }),
			{
				"a": '<a href="/">Back to home</a>',
				"p": '<p>Hello there!</p>',
			},
		);
	});

	it("does not pass any props or directives", async () => {
		assert.deepEqual(
			await Renderer.renderSite({
				"test":    TestComponent,
				"another": AnotherComponent,
			}),
			{
				"test":    (
					'<div></div>\n'
				),
				"another": (
					'<p>\n' +
					'	<kbd></kbd>\n' +
					'	<samp></samp>\n' +
					'</p>\n'
				),
			},
		);
	});

	it("is a no-op on the empty object", async () => {
		assert.deepEqual(
			await Renderer.renderSite({}),
			{},
		);
	});

	it("rejects if at least one component fails", async t => {
		await t.test("if it rejects", async () => {
			await assert.rejects(
				Renderer.renderSite({
					"a": TestComponent,
					"b": TestComponent,
					"c": TestComponent,
					"d": TestErrorComponent,
				}),
				it => it === "error",
			);
		});
		await t.test("if it throws", async () => {
			await assert.rejects(
				Renderer.renderSite({
					"a": TestComponent,
					"b": TestComponent,
					"c": TestComponent,
					"d": TestThrowingComponent,
				}),
				it => it === "error",
			);
		});
	});
});


describe("Renderer.runSite()", () => {
	it("runs a callback on each key-value pair", async () => {
		const result: Record<string, unknown> = {};
		const callback = mock.fn((key: string, value: unknown) => {
			result[key] = value;
		});
		await Renderer.runSite({
			"a": () => <a href="/">Back to home</a>,
			"p": () => <p>Hello there!</p>,
		}, {}, callback);
		assert.equal(callback.mock.callCount(), 2);
		assert.deepEqual(
			result,
			{
				"a": '<a href="/">Back to home</a>\n',
				"p": '<p>Hello there!</p>\n',
			},
		);
		mock.reset();
	});

	it("applies settings to each component", async () => {
		const result: Record<string, unknown> = {};
		await Renderer.runSite({
			"a": () => <a href="/">Back to home</a>,
			"p": () => <p>Hello there!</p>,
		}, { finalNewline: false }, (key, value) => {
			result[key] = value;
		});
		assert.deepEqual(
			result,
			{
				"a": '<a href="/">Back to home</a>',
				"p": '<p>Hello there!</p>',
			},
		);
	});

	it("does not pass any props or directives", async () => {
		const a = mock.fn<Lux.Component>((_, _lux) => (
			<a href="/">Back to home</a>
		));
		const p = mock.fn<Lux.Component>((_, _lux) => (
			<p>Hello there!</p>
		));
		await Renderer.runSite({
			"a": a,
			"p": p,
		}, {}, () => {});
		assert.deepEqual(a.mock.calls[0]?.arguments[0], { "$$": [] });
		assert.deepEqual(p.mock.calls[0]?.arguments[0], { "$$": [] });
		assert.deepEqual(a.mock.calls[0]?.arguments[1].props, {});
		assert.deepEqual(a.mock.calls[0]?.arguments[1].props, {});
		assert.equal(a.mock.calls[0]?.arguments[1].directives, undefined);
		assert.equal(p.mock.calls[0]?.arguments[1].directives, undefined);
		mock.reset();
	});

	it("is a no-op on the empty object", async () => {
		const result: Record<string, unknown> = {};
		const callback = mock.fn((key: string, value: unknown) => {
			result[key] = value;
		});
		await Renderer.runSite({}, {}, callback);
		assert.equal(callback.mock.callCount(), 0);
		assert.deepEqual(result, {});
		mock.reset();
	});

	it("rejects if at least one component fails", async t => {
		await t.test("if it rejects", async () => {
			await assert.rejects(
				Renderer.runSite({
					"a": TestComponent,
					"b": TestComponent,
					"c": TestComponent,
					"d": TestErrorComponent,
				}, {}, () => {}),
				it => it === "error",
			);
		});
		await t.test("if it throws", async () => {
			await assert.rejects(
				Renderer.runSite({
					"a": TestComponent,
					"b": TestComponent,
					"c": TestComponent,
					"d": TestThrowingComponent,
				}, {}, () => {}),
				it => it === "error",
			);
		});
	});
});
