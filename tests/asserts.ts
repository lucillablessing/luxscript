import assert                    from "node:assert/strict";
import Lux, { Renderer, unsafe } from "luxscript";



export async function assertAllFailToRender(
	jsxs:      Parameters<typeof Renderer.render>[0][],
	error:     Parameters<typeof assert.rejects>[1],
	settings?: Lux.Settings,
): Promise<void> {
	for (const jsx of jsxs) {
		await assert.rejects(Renderer.render(jsx, settings), error);
	}
}


export async function assertAllRender(
	jsxs:      Parameters<typeof Renderer.render>[0][],
	expected:  string,
	settings?: Lux.Settings,
): Promise<void> {
	for (const jsx of jsxs) {
		assert.equal(await Renderer.render(jsx, settings), expected);
	}
}


export async function assertAllRenderOneOf(
	jsxs:      Parameters<typeof Renderer.render>[0][],
	expected:  string[],
	settings?: Lux.Settings,
): Promise<void> {
	for (const jsx of jsxs) {
		assert(expected.includes(await Renderer.render(jsx, settings)));
	}
}


export async function assertFailsToRender(
	jsx:       Parameters<typeof Renderer.render>[0],
	error:     Parameters<typeof assert.rejects>[1],
	settings?: Lux.Settings,
): Promise<void> {
	await assert.rejects(Renderer.render(jsx, settings), error);
}


export async function assertRenders(
	jsx:       Parameters<typeof Renderer.render>[0],
	expected:  string,
	settings?: Lux.Settings,
): Promise<void> {
	assert.equal(await Renderer.render(jsx, settings), expected);
}


export async function assertUnsafeRerenders(
	jsx:       Parameters<typeof Renderer.render>[0],
	settings?: Lux.Settings,
): Promise<void> {
	const rendered = await Renderer.render(jsx, settings);
	assert.equal(
		await Renderer.render(unsafe(html => html(rendered)), settings),
		rendered + "\n",
	);
}


export async function assertRendersOneOf(
	jsx:       Parameters<typeof Renderer.render>[0],
	expected:  string[],
	settings?: Lux.Settings,
): Promise<void> {
	assert(expected.includes(await Renderer.render(jsx, settings)));
}
