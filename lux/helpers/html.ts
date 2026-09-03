import { voidElements,
         rawTextElements,
         escapableRawTextElements } from "../generated/exports.ts";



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


function rawTextElementBannedContents(tag: string): RegExp {
	// https://html.spec.whatwg.org/#cdata-rcdata-restrictions
	return new RegExp(`<\\/${RegExp.escape(tag)}[\\t\\n\\f\\r\\x20>/]`, "i");
}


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


export function isEscapableRawTextElement(tag: string): boolean {
	return tag in escapableRawTextElements;
}


export function isForeignElementBoundary(tag: string): boolean {
	return tag === "math" || tag === "svg";
}


export function isRawTextElement(tag: string): boolean {
	return tag in rawTextElements;
}


export function isValidAttributeName(attribute: string): boolean {
	return AttributeNameRegex.test(attribute);
}


export function isValidCommentContents(content: string): boolean {
	// https://html.spec.whatwg.org/multipage/syntax.html#comments
	return !(
		content.startsWith(">")  ||
		content.startsWith("->") ||
		content.endsWith("<!-")  ||
		content.includes("<!--") ||
		content.includes("-->")  ||
		content.includes("--!>")
	);
}


export function isValidRawTextElementContents(
	content: string,
	tag:     string,
): boolean {
	return !(rawTextElementBannedContents(tag).test(content));
}


export function isValidTagName(tagName: string): boolean {
	return ValidElementLocalNameRegex.test(tagName);
}


export function isVoidElement(tagName: string): boolean {
	return tagName in voidElements;
}


export function resolveCharacterReference(
	characterReference: string,
): (
	| { "result": "decimal", "to":  string }
	| { "result": "hex",     "to":  string }
	| { "result": "named",   "to"?: never }
	| { "result": "invalid", "to"?: never }
) {
	const match   = CharacterReferenceRegex.exec(characterReference);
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
