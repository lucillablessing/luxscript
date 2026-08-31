


export function cons   (head   , tail         )          {
	return [head, tail];
}


export function empty()              {
	return [];
}


export function* iterate   (list         )               {
	if (list.length !== 0) {
		const [head, tail] = list;
		yield head;
		yield* iterate(tail);
	}
}


export function toArray   (list         )      {
	return [...iterate(list)];
}


export function uncons   (list         )


  {
	if (list.length === 0) {
		return [undefined, undefined];
	} else {
		return [list[0], list[1]];
	}
}
