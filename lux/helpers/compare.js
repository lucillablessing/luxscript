export function compare(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
}
export function putFirst(first, a, b) {
    return a === first ? -1 : b === first ? 1 : 0;
}
export function putFirstIf(predicate, a, b) {
    const p = predicate(a);
    const q = predicate(b);
    return p && !q ? -1 : q && !p ? 1 : 0;
}
export function putLast(last, a, b) {
    return a === last ? 1 : b === last ? -1 : 0;
}
export function putLastIf(predicate, a, b) {
    const p = predicate(a);
    const q = predicate(b);
    return p && !q ? 1 : q && !p ? -1 : 0;
}
export function putThisBeforeThat(first, second, a, b) {
    return (a === first && b === second ? -1 :
        b === first && a === second ? 1 :
            0);
}
