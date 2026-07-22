export declare function compare<T>(a: T, b: T): -1 | 0 | 1;
export declare function putFirst<T>(first: T, a: T, b: T): -1 | 0 | 1;
export declare function putFirstIf<T>(predicate: (it: T) => unknown, a: T, b: T): -1 | 0 | 1;
export declare function putLast<T>(last: T, a: T, b: T): -1 | 0 | 1;
export declare function putLastIf<T>(predicate: (it: T) => unknown, a: T, b: T): -1 | 0 | 1;
export declare function putThisBeforeThat<T>(first: T, second: T, a: T, b: T): -1 | 0 | 1;
