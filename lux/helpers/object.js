export function isEmptyObject(it) {
    if (typeof it !== "object" || it === null) {
        return false;
    }
    else {
        for (const _ in it) {
            return false;
        }
        return true;
    }
}
export function isPlainObject(it) {
    if (typeof it !== "object" || it === null) {
        return false;
    }
    else {
        const proto = Object.getPrototypeOf(it);
        return proto === Object.prototype || proto === null;
    }
}
