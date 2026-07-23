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
	firstMapper: (it: string, index: number) => string,
	restMapper:  (it: string, index: number) => string = firstMapper,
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
		return (
			first === undefined ?
			input :
			[firstMapper(first, 0), ...rest.map(restMapper)].join(joinand)
		);
	};
}


export const camelCase  = asciiWords("",  asciiLowercase, asciiCapitalize);
export const kebabCase  = asciiWords("-", asciiLowercase);
export const pascalCase = asciiWords("",  asciiCapitalize);
export const snakeCase  = asciiWords("_", asciiLowercase);
