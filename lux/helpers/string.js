export function deprefix(prefix, from) {
    return from.startsWith(prefix) ? from.slice(prefix.length) : from;
}
export function desuffix(suffix, from) {
    return from.endsWith(suffix) ? from.slice(0, -suffix.length) : from;
}
export function replaceBy(input, replacements) {
    let result = input;
    for (const key in replacements) {
        if (replacements[key] !== undefined) {
            result = result.replaceAll(key, replacements[key]);
        }
    }
    return result;
}
