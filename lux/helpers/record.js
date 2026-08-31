export function deepMerge                  (
	first                         ,
	second   ,
)    {
	const merged = { ...second, ...first };
	for (const key in merged) {
		const firstValue  = first?.[key];
		const secondValue = second[key];
		const mergedValue = (
			typeof firstValue  !== "object" || firstValue  === null ||
			typeof secondValue !== "object" || secondValue === null
		) ? (
			firstValue ?? secondValue
		) : (
			deepMerge(firstValue, secondValue)
		);
		merged[key] = mergedValue;
	}
	return merged;
}


export function isEmpty(it         )          {
	if (typeof it !== "object" || it === null) {
		return false;
	} else {
		for (const _ in it) {
			return false;
		}
		return true;
	}
}


export function isPlain(it         )          {
	if (typeof it !== "object" || it === null) {
		return false;
	} else {
		const proto          = Object.getPrototypeOf(it);
		return proto === Object.prototype || proto === null;
	}
}
