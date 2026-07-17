export function deduplicate<T>(items: Iterable<T>): T[] {
	return [...new Set(items)];
}


export function isEmptyRecord(object: object): boolean {
	for (const _ in object) {
		return false;
	}
	return true;
}


export function isRecord(object: unknown): boolean {
	if (typeof object !== "object" || object === null) {
		return false;
	} else {
		const proto: unknown = Object.getPrototypeOf(object);
		return proto === Object.prototype || proto === null;
	}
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
