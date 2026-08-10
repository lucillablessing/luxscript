export function merge(first, second) {
    return (typeof first === "object" &&
        typeof second === "object" &&
        first != null &&
        second != null) ? { ...first, ...second } : (first ?? second);
}
export function mergeField(a, b, key) {
    const first = a[key];
    const second = b[key];
    return merge(first, second);
}
export function mergeObject(a, b) {
    return function (fn) {
        return fn(key => mergeField(a ?? b, b, key));
    };
}
