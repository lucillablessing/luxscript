



export function by      (
	f                       ,
	comparator                = compare,
)                {
	return function(a, b) {
		return comparator(f(a), f(b));
	};
}


export function compare   (a   , b   )             {
	return a < b ? -1 : a > b ? 1 : 0;
}


export function flip   (comparator               )                {
	return function(a, b) {
		const comparison = comparator(a, b);
		return comparison === -1 ? 1 : comparison === 1 ? -1 : 0;
	};
}


export function putFirst   (first   )                {
	return function(a, b) {
		return a === first ? -1 : b === first ? 1 : 0;
	};
}


export function putFirstIf   (
	predicate                    ,
)                {
	return function(a, b) {
		const p = predicate(a);
		const q = predicate(b);
		return p && !q ? -1 : q && !p ? 1 : 0;
	};
}


export function putLast   (last   )                {
	return flip(putFirst(last));
}


export function putLastIf   (
	predicate                    ,
)                {
	return flip(putFirstIf(predicate));
}


export function using   (...comparators                 )                {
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
