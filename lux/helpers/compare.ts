export function compare<T>(a: T, b: T): -1 | 0 | 1 {
	return a < b ? -1 : a > b ? 1 : 0;
}


export function putFirst<T>(first: T, a: T, b: T): -1 | 0 | 1 {
	return a === first ? -1 : b === first ? 1 : 0;
}


export function putFirstIf<T>(
	predicate: (it: T) => unknown,
	a:         T,
	b:         T,
): -1 | 0 | 1 {
	const p = predicate(a);
	const q = predicate(b);
	return p && !q ? -1 : q && !p ? 1 : 0;
}


export function putLast<T>(last: T, a: T, b: T): -1 | 0 | 1 {
	return a === last ? 1 : b === last ? -1 : 0;
}


export function putLastIf<T>(
	predicate: (it: T) => unknown,
	a:         T,
	b:         T,
): -1 | 0 | 1 {
	const p = predicate(a);
	const q = predicate(b);
	return p && !q ? 1 : q && !p ? -1 : 0;
}


export function putThisBeforeThat<T>(
	first:  T,
	second: T,
	a:      T,
	b:      T,
): -1 | 0 | 1 {
	return (
		a === first && b === second ? -1 :
		b === first && a === second ?  1 :
		0
	);
}
