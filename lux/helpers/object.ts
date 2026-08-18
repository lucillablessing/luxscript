export function isEmptyObject(it: unknown): boolean {
	if (typeof it !== "object" || it === null) {
		return false;
	} else {
		for (const _ in it) {
			return false;
		}
		return true;
	}
}


export function isPlain(it: unknown): boolean {
	if (typeof it !== "object" || it === null) {
		return false;
	} else {
		const proto: unknown = Object.getPrototypeOf(it);
		return proto === Object.prototype || proto === null;
	}
}


export function objectReduce<T, U>(
	object:  Record<string, U>,
	f:       (state: T, it: [string, U | undefined]) => T,
	initial: T,
): T {
	let state = initial;
	for (const key in object) {
		state = f(state, [key, object[key]]);
	}
	return state;
}
