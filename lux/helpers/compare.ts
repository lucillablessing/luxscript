export function compare<T>(a: T, b: T): -1 | 0 | 1 {
	return a < b ? -1 : a > b ? 1 : 0;
}


export function putFirst<T>(first: T, a: T, b: T): -1 | 0 | 1 {
	return a === first ? -1 : b === first ? 1 : 0;
}


export function putThisBeforeThat<T>(
	first:  T,
	second: T,
	a:      T,
	b:      T,
): -1 | 0 | 1 {
	return (
		( a === first && b === second ? -1
		: b === first && a === second ?  1
		: 0 )
	);
}
