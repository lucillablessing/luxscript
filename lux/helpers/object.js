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
export function isPlain(it) {
    if (typeof it !== "object" || it === null) {
        return false;
    }
    else {
        const proto = Object.getPrototypeOf(it);
        return proto === Object.prototype || proto === null;
    }
}
export function objectReduce(object, f, initial) {
    let state = initial;
    for (const key in object) {
        state = f(state, [key, object[key]]);
    }
    return state;
}
