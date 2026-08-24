export declare function nub<T>(them: Iterable<T>): T[];
export declare function promiseReduce<T, U>(them: Iterable<T>, f: (state: U, it: T) => Promise<U>, initial: Promise<U>): Promise<U>;
