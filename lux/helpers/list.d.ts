export type List<T> = [] | [T, List<T>];
export declare function cons<T>(head: T, tail: List<T>): List<T>;
export declare function empty(): List<never>;
export declare function iterate<T>(list: List<T>): Generator<T>;
export declare function toArray<T>(list: List<T>): T[];
export declare function uncons<T>(list: List<T>): ([undefined, undefined] | [T, List<T>]);
