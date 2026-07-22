export function isEmptyRecord(it: unknown): boolean {
	if (typeof it !== "object" || it === null) {
		return false;
	} else {
		for (const _ in it) {
			return false;
		}
		return true;
	}
}


export function isRecord(it: unknown): boolean {
	if (typeof it !== "object" || it === null) {
		return false;
	} else {
		const proto: unknown = Object.getPrototypeOf(it);
		return proto === Object.prototype || proto === null;
	}
}


export function recordReduce<T, U>(
	record:  Record<string, U>,
	f:       (state: T, it: [string, U | undefined]) => T,
	initial: T,
): T {
	let state = initial;
	for (const key in record) {
		state = f(state, [key, record[key]]);
	}
	return state;
}


export function typeOf(it: unknown): string {
	if (it === null) {
		return "null";
	} else if (typeof it === "object" && !isRecord(it)) {
		const proto: unknown = Object.getPrototypeOf(it);
		return proto?.constructor.name ?? "object";
	} else {
		return typeof it;
	}
}
