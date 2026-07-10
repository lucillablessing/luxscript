export function Fail(reason?: unknown): Promise<never> {
	return Promise.reject(reason);
}


export function Ok<T>(value: T): Promise<T> {
	return Promise.resolve(value);
}


export async function promiseReduce<T, U>(
	them:    Iterable<T>,
	f:       (state: U, it: T) => Promise<U>,
	initial: Promise<U>,
): Promise<U> {
	let state = await initial;
	for (const it of them) {
		state = await f(state, it);
	}
	return state;
}
