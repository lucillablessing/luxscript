











function isObjectNonArray(it         )          {
	return typeof it === "object" && it !== null && !Array.isArray(it);
}


function keyPath(keys                      = [])         {
	return keys.map(it => (
		typeof it === "number" ? `[${it}]` : it
	)).join(".").replaceAll(".[", "[");
}


function validateAll(
	schema           ,
	them                     ,
	keys                                   ,
)                   {
	for (const [index, value] of [...them].entries()) {
		const newKeys = keys == null ? [index] : [...keys, index];
		const result  = schema(value, newKeys);
		if (result !== undefined) {
			return result;
		}
	}
	return undefined;
}


function validateAllKeys                           (
	schema                      ,
	them                          ,
	keys                                   ,
)                   {
	for (const [key, value] of them) {
		const newKeys = keys == null ? [key] : [...keys, key];
		const result  = schema[key]?.(value, newKeys);
		if (result !== undefined) {
			return result;
		}
	}
	return undefined;
}


function validateType(expectedType        )            {
	return function(it, keys) {
		return typeof it === expectedType ? undefined : {
			"expected": expectedType,
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


export function anything(label         )            {
	return custom(label ?? "unknown", () => true);
}


export function arrayOf(
	schema           ,
)            {
	return function(it, keys) {
		if (!Array.isArray(it)) {
			return impossible("array")(it, keys);
		} else {
			const array            = it;
			return validateAll(schema, array.entries(), keys);
		}
	};
}


export function custom(
	expectedType           ,
	customPredicate                          ,
)            {
	return function(it, keys) {
		return customPredicate(it) ? undefined : {
			"expected": expectedType,
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


export function exactly(something         )            {
	return function(it, keys) {
		return it === something ? undefined : {
			"expected": String(something),
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


export function impossible(label         )            {
	return custom(label ?? "never", () => false);
}


export function match(
	regex        ,
)            {
	return custom(
		`string(${regex})`,
		it => typeof it === "string" && regex.test(it),
	);
}


export function objectOfPairs(
	schema           ,
)            {
	return function(it, keys) {
		return (
			typeof it !== "object" || it == null || Array.isArray(it) ?
			impossible("object")(it, keys) :
			validateAll(schema, Object.entries(it), keys)
		);
	};
}


export function oneOf(
	expectedValues                                ,
)            {
	return custom(
		expectedValues.join(" | "),
		it => expectedValues.includes(it),
	);
}


export function shape(
	schema                           ,
)            {
	return function(it, keys) {
		return (
			typeof it !== "object" || it == null || Array.isArray(it) ?
			impossible("object")(it, keys) :
			validateAllKeys(schema, Object.entries(it), keys)
		);
	};
}


export function tuple(
	schema                                    ,
)            {
	return function(it, keys) {
		if (!Array.isArray(it)) {
			return impossible("array")(it, keys);
		} else {
			const array            = it;
			return validateAllKeys(schema, array.entries(), keys);
		}
	};
}


export function validate(validator           , it         ) {
	return validator(it);
}


export const array   = custom("array", Array.isArray);
export const object  = custom("object", isObjectNonArray);
export const bigint  = validateType("bigint");
export const boolean = validateType("boolean");
export const fn      = validateType("function");
export const number  = validateType("number");
export const string  = validateType("string");
export const symbol  = validateType("symbol");
