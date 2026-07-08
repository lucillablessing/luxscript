// #region comparison-helpers
// ==========================

export function compare<T>(a: T, b: T): -1 | 0 | 1 {
	return a < b ? -1 : a > b ? 1 : 0;
}


export function putFirst<T>(first: T, a: T, b: T): -1 | 0 | 1 {
	return a === first ? -1 : b === first ? 1 : 0;
}


export function putThisBeforeThat<T>(
	first:  T,
	second: T,
	a:      T,
	b:      T,
): -1 | 0 | 1 {
	return (
		( a === first && b === second ? -1
		: b === first && a === second ?  1
		: 0 )
	);
}

// #endregion



// #region string-helpers
// ======================

export function deprefix(prefix: string, from: string): string {
	return from.startsWith(prefix) ? from.slice(prefix.length) : from;
}


export function desuffix(suffix: string, from: string): string {
	return from.endsWith(suffix) ? from.slice(0, -suffix.length) : from;
}


export function isAllWhitespace(input: string): boolean {
	return typeof input === "string" && /^\s*$/.test(input);
}


export function replaceBy(
	input:        string,
	replacements: Record<string, string>,
): string {
	let result = input;
	for (const key in replacements) {
		result = result.replaceAll(key, replacements[key] ?? key);
	}
	return result;
}


export function remove(from: string, removand: string | RegExp): string {
	return from.replaceAll(removand, "");
}


export function toKebabCase(input: string): string {
	return (
		input
		.trim()
		.replace(/((?<=[a-z])(?=[A-Z]))|([\s_]+)/g, "-")
		.toLowerCase()
	);
}


export function unicodeLength(input: string): number {
	return [...input].length;
}

// #endregion



// #region display-helpers
// =======================

export function display(it: unknown): string {
	return (
		( it == null
		? String(it)
		: typeof it === "string"
		? JSON.stringify(it)
		: typeof it === "function"
		? displayFunction(it)
		: typeof it === "object"
		? (
			( Array.isArray(it)
			? displayArray(it)
			: it instanceof Set
			? displaySet(it)
			: it instanceof Map
			? displayMap(it)
			: displayRecord(it) )
		)
		: String(it) )
	);
}


export function displayArray(items: unknown[] | readonly unknown[]): string {
	const inner = items.map(it => `${display(it)}`).join(", ");
	return `[${inner}]`;
}


export function displayFunction(fn: Function): string {
	const { name, length } = fn;
	const prefix = name !== "" ? `function ${name}` : "function";
	const infix  = length === 0 ? "" : `...[${length}]`;
	return `${prefix}(${infix}) { ... }`;
}


export function displayMap(map: Map<unknown, unknown>): string {
	const inner = (
		map.entries()
		.map(([key, value]) => `${display(key)}: ${display(value)}`)
		.toArray().join(", ")
	);
	return `Map{ ${inner} }`;
}


export function displayRecord(items: object): string {
	const inner = (
		Object.entries(items)
		.map(([key, value]) => `${display(key)}: ${display(value)}`)
		.join(", ")
	);
	return `{ ${inner} }`;
}


export function displaySet(set: Set<unknown>): string {
	const inner = set.values().map(display).toArray().join(", ");
	return `Set{ ${inner} }`;
}


export function format(
	template:      string,
	replacements?: Record<string, unknown>,
): string {
	const x = JSON.stringify;
	const d = display;
	const s = (it: unknown) => String(it);
	const D = (it: unknown) => d(it).replaceAll("\n", "\n\t");
	const S = (it: unknown) => s(it).replaceAll("\n", "\n\t");
	return replacements == null ? template : template.replaceAll(
		/{{([^|}]+?)(?:\|([dsDSx]))?}}/g,
		(match, $1: string | undefined, $2: string | undefined) => (
			( $1 == null
			? match
			: !($1 in replacements)
			? match
			: $2 === "x"
			? x(replacements[$1])
			: $2 === "D"
			? D(replacements[$1])
			: $2 === "d"
			? d(replacements[$1])
			: $2 === "S"
			? S(replacements[$1])
			: s(replacements[$1]) )
		),
	);
}

// #endregion



// #region array-record-helpers
// ============================

export function deduplicate<T>(items: Iterable<T>): T[] {
	return [...new Set(items)];
}


export function isEmptyRecord(record: object): boolean {
	for (const _ in record) {
		return false;
	}
	return true;
}


export function isRecord(object: object): boolean {
	if (typeof object !== "object" || object === null) {
		return false;
	} else {
		const prototype = safePrototype(object);
		return prototype === Object.prototype || prototype == null;
	}
}


export function safePrototype(object: object): unknown {
	return Object.getPrototypeOf(object);
}

// #endregion



// #region promise-helpers
// =======================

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

// #endregion



// #region misc-helpers
// ====================

export function cache<T extends WeakKey, U>(f: (it: T) => U): (it: T) => U {
	const cache = new WeakMap<T, U>();
	return it => {
		if (cache.has(it)) {
			// this should really just be `return cache.get(it)`,
			// but typescript isn't smart enough to reason that if
			// cache.has(it) then cache.get(it) won't be undefined
			// this has the unfortunate consequence of po a real
			// `undefined` will never be cached
			const result = cache.get(it);
			return result !== undefined ? result : f(it);
		} else {
			const result = f(it);
			cache.set(it, result);
			return result;
		}
	};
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


export function typeOf(it: unknown): string {
	return (
		( it === null
		? "null"
		: typeof it === "object" && !isRecord(it)
		? safePrototype(it)?.constructor.name ?? "object"
		: typeof it )
	);
}

// #endregion
