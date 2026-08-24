function asciiCapitalize(input: string): string {
	if (input === "") {
		return "";
	} else {
		return (
			asciiUppercase(input.slice(0, 1)) +
			asciiLowercase(input.slice(1))
		);
	}
}


function asciiLowercase(input: string): string {
	return input.toLowerCase();
}


function asciiUppercase(input: string): string {
	return input.toUpperCase();
}


function asciiWords(
	joinand:     string,
	firstMapper: Parameters<Array<string>["map"]>[0],
	restMapper:  Parameters<Array<string>["map"]>[0] = firstMapper,
): (input: string) => string {
	return function(input) {
		const splitWords = (
			input
			.trim()
			// split at spaces, underscores, and dashes
			.split(/[\s_-]+/)
			// subsplit at capital letters in the middle of the word
			.flatMap(it => it.split(/(?<!^)(?=[A-Z])/))
		);
		const [first, ...rest] = splitWords;
		return first === undefined ? input : (
			[
				firstMapper(first, 0, splitWords),
				...rest.map(restMapper)
			].join(joinand)
		);
	};
}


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


export const camelCase  = asciiWords("",  asciiLowercase, asciiCapitalize);
export const kebabCase  = asciiWords("-", asciiLowercase);
export const pascalCase = asciiWords("",  asciiCapitalize);
export const snakeCase  = asciiWords("_", asciiLowercase);
