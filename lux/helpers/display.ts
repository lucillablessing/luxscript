export function display(it: unknown): string {
	return (
		it === undefined         ? "undefined" :
		it === null              ? "null" :
		typeof it === "string"   ? JSON.stringify(it) :
		typeof it === "function" ? displayFunction(it) :
		typeof it === "object"   ? (
			Array.isArray(it) ? displayArray(it) :
			it instanceof Set ? displaySet(it) :
			it instanceof Map ? displayMap(it) :
			displayObject(it)
		) :
		String(it)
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
		.toArray()
		.join(", ")
	);
	return `Map{ ${inner} }`;
}


export function displayObject(object: object): string {
	const proto: unknown = Object.getPrototypeOf(object);
	return (
		proto !== Object.prototype && proto !== null ?
		`{${object.constructor.name}}` :
		displayRecord(object)
	);
}


export function displayRecord(items: object): string {
	const inner = (
		Object.entries(items)
		.map(([key, value]) => `${display(key)}: ${display(value)}`)
		.join(", ")
	);
	return inner === "" ? "{}" : `{ ${inner} }`;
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
			$1 == null            ? match :
			!($1 in replacements) ? match :
			$2 === "x"            ? x(replacements[$1]) :
			$2 === "D"            ? D(replacements[$1]) :
			$2 === "d"            ? d(replacements[$1]) :
			$2 === "S"            ? S(replacements[$1]) :
			s(replacements[$1])
		),
	);
}
