export declare function Fail(reason?: unknown): Promise<never>;
export declare function Ok<T>(value: T): Promise<T>;
export declare function cached<T extends WeakKey, U>(f: (it: T) => U): (it: T) => U;
export declare function debug<T>(it: T, ...more: unknown[]): T;
export declare function panic(it: unknown): never;
export declare function typeOf(it: unknown): string;
