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


export function isPlainObject(it: unknown): boolean {
	if (typeof it !== "object" || it === null) {
		return false;
	} else {
		const proto: unknown = Object.getPrototypeOf(it);
		return proto === Object.prototype || proto === null;
	}
}
