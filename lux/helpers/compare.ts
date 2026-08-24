export type Comparison    = -1 | 0 | 1;
export type Comparator<T> = (a: T, b: T) => Comparison;


export function by<T, U>(
	f:          (it: T) => U,
	comparator: Comparator<U> = compare,
): Comparator<T> {
	return function(a, b) {
		return comparator(f(a), f(b));
	};
}


export function compare<T>(a: T, b: T): Comparison {
	return a < b ? -1 : a > b ? 1 : 0;
}


export function flip<T>(comparator: Comparator<T>): Comparator<T> {
	return function(a, b) {
		const comparison = comparator(a, b);
		return comparison === -1 ? 1 : comparison === 1 ? -1 : 0;
	};
}


export function putFirst<T>(first: T): Comparator<T> {
	return function(a, b) {
		return a === first ? -1 : b === first ? 1 : 0;
	};
}


export function putFirstIf<T>(
	predicate: (it: T) => unknown,
): Comparator<T> {
	return function(a, b) {
		const p = predicate(a);
		const q = predicate(b);
		return p && !q ? -1 : q && !p ? 1 : 0;
	};
}


export function putLast<T>(last: T): Comparator<T> {
	return flip(putFirst(last));
}


export function putLastIf<T>(
	predicate: (it: T) => unknown,
): Comparator<T> {
	return flip(putFirstIf(predicate));
}


export function using<T>(...comparators: Comparator<T>[]): Comparator<T> {
	return function(a, b) {
		for (const comparator of comparators) {
			const comparison = comparator(a, b);
			if (comparison !== 0) {
				return comparison;
			}
		}
		return 0;
	};
}
