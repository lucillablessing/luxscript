function asciiCapitalize(input) {
    if (input === "") {
        return "";
    }
    else {
        return (asciiUppercase(input.slice(0, 1)) +
            asciiLowercase(input.slice(1)));
    }
}
function asciiLowercase(input) {
    return input.toLowerCase();
}
function asciiUppercase(input) {
    return input.toUpperCase();
}
function asciiWords(joinand, firstMapper, restMapper = firstMapper) {
    return function (input) {
        const splitWords = (input
            .trim()
            .split(/[\s_-]+/)
            .flatMap(it => it.split(/(?<!^)(?=[A-Z])/)));
        const [first, ...rest] = splitWords;
        return (first === undefined ?
            input :
            [firstMapper(first, 0), ...rest.map(restMapper)].join(joinand));
    };
}
export const camelCase = asciiWords("", asciiLowercase, asciiCapitalize);
export const kebabCase = asciiWords("-", asciiLowercase);
export const pascalCase = asciiWords("", asciiCapitalize);
export const snakeCase = asciiWords("_", asciiLowercase);
