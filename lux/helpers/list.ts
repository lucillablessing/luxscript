export type List<T> = [] | [T, List<T>];


export function cons<T>(head: T, tail: List<T>): List<T> {
	return [head, tail];
}


export function empty(): List<never> {
	return [];
}


export function from<T>(them: T[]): List<T> {
	if (!(0 in them)) {
		return empty();
	} else {
		const [head, ...rest] = them;
		return cons(head, from(rest));
	}
}


export function* iterate<T>(list: List<T>): Generator<T> {
	if (list.length !== 0) {
		const [head, tail] = list;
		yield head;
		yield* iterate(tail);
	}
}


export function of<T>(...them: T[]): List<T> {
	return from(them);
}


export function toArray<T>(list: List<T>): T[] {
	return [...iterate(list)];
}
