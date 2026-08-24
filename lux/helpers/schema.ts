export type ValidationResult = undefined | {
	"expected": string;
	"path":     string;
	"value":    unknown;
};

export type Validator = (
	it:    unknown,
	keys?: (string | number)[],
) => ValidationResult;


function isObjectNonArray(it: unknown): boolean {
	return typeof it === "object" && it !== null && !Array.isArray(it);
}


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


function validateType(expectedType: string): Validator {
	return function(it, keys) {
		return typeof it === expectedType ? undefined : {
			"expected": expectedType,
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


export function anything(label?: string): Validator {
	return custom(label ?? "unknown", () => true);
}


export function arrayOf(
	schema: Validator,
): Validator {
	return function(it, keys) {
		if (!Array.isArray(it)) {
			return impossible("array")(it, keys);
		} else {
			const array: unknown[] = it;
			return validateAll(schema, array.entries(), keys);
		}
	};
}


export function custom(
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


export function exactly(something: unknown): Validator {
	return function(it, keys) {
		return it === something ? undefined : {
			"expected": String(something),
			"path":     keyPath(keys),
			"value":    it,
		};
	};
}


export function impossible(label?: string): Validator {
	return custom(label ?? "never", () => false);
}


export function match(
	regex: RegExp,
): Validator {
	return custom(
		`string(${regex})`,
		it => typeof it === "string" && regex.test(it),
	);
}


export function objectOfPairs(
	schema: Validator,
): Validator {
	return function(it, keys) {
		return (
			typeof it !== "object" || it == null || Array.isArray(it) ?
			impossible("object")(it, keys) :
			validateAll(schema, Object.entries(it), keys)
		);
	};
}


export function oneOf(
	expectedValues: unknown[] | readonly unknown[],
): Validator {
	return custom(
		expectedValues.join(" | "),
		it => expectedValues.includes(it),
	);
}


export function shape(
	schema: Record<string, Validator>,
): Validator {
	return function(it, keys) {
		return (
			typeof it !== "object" || it == null || Array.isArray(it) ?
			impossible("object")(it, keys) :
			validateAllKeys(schema, Object.entries(it), keys)
		);
	};
}


export function tuple(
	schema: Validator[] | readonly Validator[],
): Validator {
	return function(it, keys) {
		if (!Array.isArray(it)) {
			return impossible("array")(it, keys);
		} else {
			const array: unknown[] = it;
			return validateAllKeys(schema, array.entries(), keys);
		}
	};
}


export function validate(validator: Validator, it: unknown) {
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
