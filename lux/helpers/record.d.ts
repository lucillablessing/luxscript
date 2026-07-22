export declare function isEmptyRecord(it: unknown): boolean;
export declare function isRecord(it: unknown): boolean;
export declare function recordReduce<T, U>(record: Record<string, U>, f: (state: T, it: [string, U | undefined]) => T, initial: T): T;
export declare function typeOf(it: unknown): string;
