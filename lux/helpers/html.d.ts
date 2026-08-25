export { default as voidElements } from "../../whatwg/generated/void.json";
export { default as rawTextElements } from "../../whatwg/generated/raw-text.json";
export { default as escapableRawTextElements } from "../../whatwg/generated/escapable-raw-text.json";
export declare function escapeLooseAmpersands(string: string): string;
export declare function isForeignElementBoundary(tagName: string): boolean;
export declare function isValidAttributeName(attributeName: string): boolean;
export declare function isValidTagName(tagName: string): boolean;
export declare function resolveCharacterReference(characterReference: string): ({
    "result": "decimal";
    "to": string;
} | {
    "result": "hex";
    "to": string;
} | {
    "result": "named";
    "to"?: never;
} | {
    "result": "invalid";
    "to"?: never;
});
