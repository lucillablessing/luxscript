function path(keys = []) {
    return keys.map(it => (typeof it === "number" ? `[${it}]` : it)).join(".").replaceAll(".[", "[");
}
function validateAll(schema, them, keys) {
    for (const [index, value] of [...them].entries()) {
        const newKeys = keys == null ? [index] : [...keys, index];
        const result = schema(value, newKeys);
        if (result !== undefined) {
            return result;
        }
    }
    return undefined;
}
function validateAllKeys(schema, them, keys) {
    for (const [key, value] of them) {
        const newKeys = keys == null ? [key] : [...keys, key];
        const result = schema[key]?.(value, newKeys);
        if (result !== undefined) {
            return result;
        }
    }
    return undefined;
}
function mustBeA(expectedType) {
    return function (it, keys) {
        return typeof it === expectedType ? undefined : {
            "expected": expectedType,
            "path": path(keys),
            "value": it,
        };
    };
}
function mustBeACustom(expectedType, customPredicate) {
    return function (it, keys) {
        return customPredicate(it) ? undefined : {
            "expected": expectedType,
            "path": path(keys),
            "value": it,
        };
    };
}
function mustBeATupleOf(schema) {
    return function (it, keys) {
        return (!Array.isArray(it) ?
            validateAlwaysFail("array")(it, keys) :
            validateAllKeys(schema, it.entries(), keys));
    };
}
function mustBeAnObjectOfPairs(schema) {
    return function (it, keys) {
        return (typeof it !== "object" || it == null || Array.isArray(it) ?
            validateAlwaysFail("object")(it, keys) :
            validateAll(schema, Object.entries(it), keys));
    };
}
function mustBeExactly(something) {
    return function (it, keys) {
        return it === something ? undefined : {
            "expected": String(something),
            "path": path(keys),
            "value": it,
        };
    };
}
function mustBeOfShape(schema) {
    return function (it, keys) {
        return (typeof it !== "object" || it == null || Array.isArray(it) ?
            validateAlwaysFail("object")(it, keys) :
            validateAllKeys(schema, Object.entries(it), keys));
    };
}
function mustBeOneOf(expectedValues) {
    return mustBeACustom(expectedValues.join(" | "), it => expectedValues.includes(it));
}
function mustMatch(regex) {
    return mustBeACustom(`string(${regex})`, it => typeof it === "string" && regex.test(it));
}
function validateAlwaysFail(label) {
    return mustBeACustom(label ?? "never", () => false);
}
function validateAlwaysSucceed(label) {
    return mustBeACustom(label ?? "unknown", () => true);
}
export const mustBe = {
    impossible: validateAlwaysFail,
    anything: validateAlwaysSucceed,
    custom: mustBeACustom,
    exactly: mustBeExactly,
    oneOf: mustBeOneOf,
    matching: mustMatch,
    shape: mustBeOfShape,
    objectOfPairs: mustBeAnObjectOfPairs,
    tuple: mustBeATupleOf,
    undefined: mustBeA("undefined"),
    boolean: mustBeA("boolean"),
    string: mustBeA("string"),
    number: mustBeA("number"),
    bigint: mustBeA("bigint"),
    symbol: mustBeA("symbol"),
    function: mustBeA("function"),
    array: mustBeACustom("array", Array.isArray),
    null: mustBeACustom("null", it => it === null),
    object: mustBeACustom("object", it => (typeof it === "object" && it != null && !Array.isArray(it))),
};
