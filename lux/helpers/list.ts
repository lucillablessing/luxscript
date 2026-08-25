export type List<T> = [] | [T, List<T>];


export function cons<T>(head: T, tail: List<T>): List<T> {
	return [head, tail];
}


export function empty(): List<never> {
	return [];
}


export function* iterate<T>(list: List<T>): Generator<T> {
	if (list.length !== 0) {
		const [head, tail] = list;
		yield head;
		yield* iterate(tail);
	}
}


export function toArray<T>(list: List<T>): T[] {
	return [...iterate(list)];
}


export function uncons<T>(list: List<T>): (
	| [undefined, undefined]
	| [T, List<T>]
) {
	if (list.length === 0) {
		return [undefined, undefined];
	} else {
		return [list[0], list[1]];
	}
}
