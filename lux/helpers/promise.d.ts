export declare function Fail(reason?: unknown): Promise<never>;
export declare function Ok<T>(value: T): Promise<T>;
export declare function promiseReduce<T, U>(them: Iterable<T>, f: (state: U, it: T) => Promise<U>, initial: Promise<U>): Promise<U>;
