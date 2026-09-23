import whatwg from "./whatwg.ts";



await async function(): Promise<void> {
	await whatwg({ "write": false });
}();
