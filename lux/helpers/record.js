export function isEmptyRecord(it) {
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
export function isRecord(it) {
    if (typeof it !== "object" || it === null) {
        return false;
    }
    else {
        const proto = Object.getPrototypeOf(it);
        return proto === Object.prototype || proto === null;
    }
}
export function recordReduce(record, f, initial) {
    let state = initial;
    for (const key in record) {
        state = f(state, [key, record[key]]);
    }
    return state;
}
