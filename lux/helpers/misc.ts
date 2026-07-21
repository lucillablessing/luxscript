export function cache<T extends WeakKey, U>(f: (it: T) => U): (it: T) => U {
	const cacheMap = new WeakMap<T, U>();
	return it => cacheMap.getOrInsertComputed(it, () => f(it));
}


export function debug<T>(it: T, ...more: unknown[]): T {
	console.log(it, ...more);
	return it;
}


export function makeSymbolContainer<T>(description?: string): {
	"for":    (input: T)      => symbol,
	"keyFor": (key:   symbol) => T | undefined,
} {
	const map = new WeakMap<symbol, T>();
	return {
		"for": input => {
			const symbol = Symbol(description);
			map.set(symbol, input);
			return symbol;
		},
		"keyFor": symbol => map.get(symbol),
	};
}
