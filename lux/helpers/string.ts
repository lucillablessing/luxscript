export function allIndicesOf(character: string, string: string): number[] {
	return (
		[...string]
		.map((it, index) => it === character ? index : undefined)
		.filter(it => it !== undefined)
	);
}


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
		if (replacements[key] !== undefined) {
			result = result.replaceAll(key, replacements[key]);
		}
	}
	return result;
}


export function remove(from: string, removand: string | RegExp): string {
	return from.replaceAll(removand, "");
}


export function splitAtWhitespace(input: string): string[] {
	return input.split(/\s+/);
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
