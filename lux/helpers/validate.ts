export type ValidationResult = undefined | {
	"expected": string;
	"path":     string;
	"value":    unknown;
};

export type Validator = (
	it:    unknown,
	keys?: (string | number)[],
) => ValidationResult;


function keyPath(keys: (string | number)[] = []): string {
	return keys.map(it => (
		typeof it === "number" ? `[${it}]` : it
	)).join(".").replaceAll(".[", "[");
}


function validateAll(
	schema: Validator,
	them:   Iterable<unknown>,
	keys:   (string | number)[] | undefined,
): ValidationResult {
	for (const [index, value] of [...them].entries()) {
		const newKeys = keys == null ? [index] : [...keys, index];
		const result  = schema(value, newKeys);
		if (result !== undefined) {
			return result;
		}
	}
	return undefined;
}


function validateAllKeys<K extends string | number>(
	schema: Record<K, Validator>,
	them:   Iterable<[K, unknown]>,
	keys:   (string | number)[] | undefined,
): ValidationResult {
	for (const [key, value] of them) {
		const newKeys = keys == null ? [key] : [...keys, key];
		const result  = schema[key]?.(value, newKeys);
		if (result !== undefined) {
			return result;
		}
	}
	return undefined;
}


function mustBeA(expectedType: string): Validator {
	return function(it, keys) {
		return typeof it === expectedType ? undefined : {
			"expected": expectedType,
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


function mustBeACustom(
	expectedType:    string,
	customPredicate: (it: unknown) => boolean,
): Validator {
	return function(it, keys) {
		return customPredicate(it) ? undefined : {
			"expected": expectedType,
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


function mustBeATupleOf(
	schema: Validator[] | readonly Validator[],
): Validator {
	return function(it, keys) {
		if (!Array.isArray(it)) {
			return validateAlwaysFail("array")(it, keys);
		} else {
			const array: unknown[] = it;
			return validateAllKeys(schema, array.entries(), keys);
		}
	};
}


function mustBeAnArrayOf(
	schema: Validator,
): Validator {
	return function(it, keys) {
		if (!Array.isArray(it)) {
			return validateAlwaysFail("array")(it, keys);
		} else {
			const array: unknown[] = it;
			return validateAll(schema, array.entries(), keys);
		}
	};
}


function mustBeAnObjectOfPairs(
	schema: Validator,
): Validator {
	return function(it, keys) {
		return (
			typeof it !== "object" || it == null || Array.isArray(it) ?
			validateAlwaysFail("object")(it, keys) :
			validateAll(schema, Object.entries(it), keys)
		);
	};
}


function mustBeExactly(something: unknown): Validator {
	return function(it, keys) {
		return it === something ? undefined : {
			"expected": String(something),
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


function mustBeOfShape(
	schema: Record<string, Validator>,
): Validator {
	return function(it, keys) {
		return (
			typeof it !== "object" || it == null || Array.isArray(it) ?
			validateAlwaysFail("object")(it, keys) :
			validateAllKeys(schema, Object.entries(it), keys)
		);
	};
}


function mustBeOneOf(
	expectedValues: unknown[] | readonly unknown[],
): Validator {
	return mustBeACustom(
		expectedValues.join(" | "),
		it => expectedValues.includes(it),
	);
}


function mustMatch(
	regex: RegExp,
): Validator {
	return mustBeACustom(
		`string(${regex})`,
		it => typeof it === "string" && regex.test(it),
	);
}


function validateAlwaysFail(label?: string): Validator {
	return mustBeACustom(label ?? "never", () => false);
}


function validateAlwaysSucceed(label?: string): Validator {
	return mustBeACustom(label ?? "unknown", () => true);
}


export const validate = Object.assign(
	function(validator: Validator, it: unknown) {
		return validator(it);
	},
	{
		impossible:    validateAlwaysFail,
		anything:      validateAlwaysSucceed,
		custom:        mustBeACustom,
		exactly:       mustBeExactly,
		oneOf:         mustBeOneOf,
		match:         mustMatch,
		shape:         mustBeOfShape,
		objectOfPairs: mustBeAnObjectOfPairs,
		tuple:         mustBeATupleOf,
		arrayOf:       mustBeAnArrayOf,
		undefined:     mustBeA("undefined"),
		boolean:       mustBeA("boolean"),
		string:        mustBeA("string"),
		number:        mustBeA("number"),
		bigint:        mustBeA("bigint"),
		symbol:        mustBeA("symbol"),
		function:      mustBeA("function"),
		array:         mustBeACustom("array", Array.isArray),
		null:          mustBeACustom("null", it => it === null),
		object:        mustBeACustom("object", it => (
			typeof it === "object" &&
			it !== null &&
			!Array.isArray(it)
		)),
	} as const,
);
