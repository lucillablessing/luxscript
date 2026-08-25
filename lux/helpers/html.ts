export { default as voidElements }
from "../../whatwg/generated/void.json"               with { "type": "json" };
export { default as rawTextElements }
from "../../whatwg/generated/raw-text.json"           with { "type": "json" };
export { default as escapableRawTextElements }
from "../../whatwg/generated/escapable-raw-text.json" with { "type": "json" };



const AttributeNameRegex = (
	// https://html.spec.whatwg.org/#attributes-2
	/^[^\x00-\x1f\x7f-\x9f\x20"'>/=\p{Noncharacter_Code_Point}]+$/u
);

const CharacterReferenceRegex = (
	// https://html.spec.whatwg.org/#character-references
	/^&(?:#(?<decimal>[0-9]+)|#[xX](?<hex>[0-9A-Fa-f]+)|(?<named>[A-Za-z0-9]+));$/u
);

const ValidElementLocalNameRegex = (
	// https://dom.spec.whatwg.org/#valid-element-local-name
	/^(?:[A-Za-z][^\0\t\n\f\r\u0020/>]*|[:_\u0080-\u{10FFFF}][A-Za-z0-9-.:_\u0080-\u{10FFFF}]*)$/u
);


function hasCharacterReferenceAtIndex(index: number, string: string) {
	if (string[index] !== "&") {
		return false;
	} else {
		const nextSemicolonIndex = string.indexOf(";", index);
		if (nextSemicolonIndex < 0) {
			return false;
		} else {
			const characterReference = string.slice(
				index,
				nextSemicolonIndex + 1,
			);
			return CharacterReferenceRegex.test(characterReference);
		}
	}
}


export function escapeLooseAmpersands(string: string): string {
	return string.replaceAll(
		"&",
		(_, offset: unknown) => (
			typeof offset !== "number" ||
			hasCharacterReferenceAtIndex(offset, string) ?
			"&" :
			"&amp;"
		),
	);
}


export function isForeignElementBoundary(tagName: string): boolean {
	return tagName === "math" || tagName === "svg";
}


export function isValidAttributeName(attributeName: string): boolean {
	return AttributeNameRegex.test(attributeName);
}


export function isValidTagName(tagName: string): boolean {
	return ValidElementLocalNameRegex.test(tagName);
}


export function resolveCharacterReference(
	characterReference: string,
): (
	| { "result": "decimal", "to":  string }
	| { "result": "hex",     "to":  string }
	| { "result": "named",   "to"?: never }
	| { "result": "invalid", "to"?: never }
) {
	const match = CharacterReferenceRegex.exec(characterReference);
	const decimal = match?.groups?.["decimal"];
	const hex     = match?.groups?.["hex"];
	const named   = match?.groups?.["named"];
	return (
		decimal != null ?
		{
			"result": "decimal",
			"to":     String.fromCodePoint(parseInt(decimal, 10)),
		} :
		hex != null ?
		{
			"result": "hex",
			"to":     String.fromCodePoint(parseInt(hex, 16)),
		} :
		named != null ?
		{ "result": "named" } :
		{ "result": "invalid" }
	);
}
