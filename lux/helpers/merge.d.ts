export type MergeBlock<T extends object> = (fn: ($: <K extends keyof T>(key: K) => T[K]) => T) => T;
export declare function merge<T>(first: T | undefined, second: T): T;
export declare function mergeField<T extends object, K extends keyof T>(a: Partial<T>, b: T, key: K): T[K];
export declare function mergeObject<T extends object>(a: Partial<T> | undefined, b: T): MergeBlock<T>;
