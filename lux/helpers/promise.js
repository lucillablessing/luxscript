export function Fail(reason) {
    return Promise.reject(reason);
}
export function Ok(value) {
    return Promise.resolve(value);
}
export async function promiseReduce(them, f, initial) {
    let state = await initial;
    for (const it of them) {
        state = await f(state, it);
    }
    return state;
}
