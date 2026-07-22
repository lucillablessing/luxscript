export function cache(f) {
    const cacheMap = new WeakMap();
    return it => cacheMap.getOrInsertComputed(it, () => f(it));
}
export function debug(it, ...more) {
    console.log(it, ...more);
    return it;
}
