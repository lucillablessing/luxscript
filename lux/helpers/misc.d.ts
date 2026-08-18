export declare function cached<T extends WeakKey, U>(f: (it: T) => U): (it: T) => U;
export declare function debug<T>(it: T, ...more: unknown[]): T;
export declare function typeOf(it: unknown): string;
