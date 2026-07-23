export function cache(f) {
    const cacheMap = new WeakMap();
    return it => cacheMap.getOrInsertComputed(it, () => f(it));
}
export function debug(it, ...more) {
    console.log(it, ...more);
    return it;
}
export function typeOf(it) {
    if (it === null) {
        return "null";
    }
    else if (typeof it === "object") {
        const proto = Object.getPrototypeOf(it);
        return (proto !== Object.prototype && proto !== null ?
            proto?.constructor.name ?? "object" :
            "object");
    }
    else {
        return typeof it;
    }
}
