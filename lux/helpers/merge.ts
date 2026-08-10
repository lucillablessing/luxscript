export function merge<T>(first: T | undefined, second: T): T {
	return (
		typeof first  === "object" &&
		typeof second === "object" &&
		first  != null &&
		second != null
	) ? { ...first, ...second } : (first ?? second);
}


export function mergeField<T extends object, K extends keyof T>(
	a:   Partial<T>,
	b:   T,
	key: K,
): T[K] {
	const first: T[K] | undefined = a[key];
	const second = b[key];
	return merge(first, second);
}


export function mergeObject<T extends object>(
	a: Partial<T> | undefined,
	b: T,
): (
	block: (
		m: <K extends keyof T>(key: K) => T[K],
	) => T,
) => T {
	return function(block) {
		return block(key => mergeField(a ?? b, b, key));
	};
}
