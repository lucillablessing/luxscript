export function cache<T extends WeakKey, U>(f: (it: T) => U): (it: T) => U {
	const cacheMap = new WeakMap<T, U>();
	return it => cacheMap.getOrInsertComputed(it, () => f(it));
}


export function debug<T>(it: T, ...more: unknown[]): T {
	console.log(it, ...more);
	return it;
}


export function never(it: never): never {
	return it;
}


export function nop<T>(): T | void {
	return undefined;
}
