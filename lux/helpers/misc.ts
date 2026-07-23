export function cache<T extends WeakKey, U>(f: (it: T) => U): (it: T) => U {
	const cacheMap = new WeakMap<T, U>();
	return it => cacheMap.getOrInsertComputed(it, () => f(it));
}


export function debug<T>(it: T, ...more: unknown[]): T {
	console.log(it, ...more);
	return it;
}


export function typeOf(it: unknown): string {
	if (it === null) {
		return "null";
	} else if (typeof it === "object") {
		const proto: unknown = Object.getPrototypeOf(it);
		return (
			proto !== Object.prototype && proto !== null ?
			proto?.constructor.name ?? "object" :
			"object"
		);
	} else {
		return typeof it;
	}
}
