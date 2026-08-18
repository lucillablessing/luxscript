export declare function isEmptyObject(it: unknown): boolean;
export declare function isPlain(it: unknown): boolean;
export declare function objectReduce<T, U>(object: Record<string, U>, f: (state: T, it: [string, U | undefined]) => T, initial: T): T;
