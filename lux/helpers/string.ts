export function deprefix(prefix: string, from: string): string {
	return from.startsWith(prefix) ? from.slice(prefix.length) : from;
}


export function desuffix(suffix: string, from: string): string {
	return from.endsWith(suffix) ? from.slice(0, -suffix.length) : from;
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
