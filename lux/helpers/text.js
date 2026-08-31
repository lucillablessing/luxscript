function asciiCapitalize(input        )         {
	if (input === "") {
		return "";
	} else {
		return (
			asciiUppercase(input.slice(0, 1)) +
			asciiLowercase(input.slice(1))
		);
	}
}


function asciiLowercase(input        )         {
	return input.toLowerCase();
}


function asciiUppercase(input        )         {
	return input.toUpperCase();
}


function asciiWords(
	joinand            ,
	firstMapper                                     ,
	restMapper                                       = firstMapper,
)                            {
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


export function deprefix(prefix        , from        )         {
	return from.startsWith(prefix) ? from.slice(prefix.length) : from;
}


export function desuffix(suffix        , from        )         {
	return from.endsWith(suffix) ? from.slice(0, -suffix.length) : from;
}


export function replaceBy(
	input               ,
	replacements                        ,
)         {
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
