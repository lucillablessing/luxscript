import { AllKeysFrom, AnyObject, AssertExtends, FunctionOf, Merge, Nullish, ReplaceParameter, Tail, Undepartial } from "./helpers/types.ts";
export interface LuxIntrinsicElements {
}
type LuxIntrinsicElementsDefault = Record<(keyof HTMLElementTagNameMap | keyof HTMLElementDeprecatedTagNameMap | keyof SVGElementTagNameMap | keyof MathMLElementTagNameMap), AnyObject>;
type AreIntrinsicElementTypingsGiven = ({} extends LuxIntrinsicElements ? false : true);
type LuxIntrinsicElementsInternal = (AreIntrinsicElementTypingsGiven extends true ? LuxIntrinsicElements : LuxIntrinsicElementsDefault);
export type TagName = Extract<keyof LuxIntrinsicElementsInternal, string>;
export type Props = object;
export type AnyProps = AnyObject;
export type PropsOf<T extends TagName, P extends Props = Props> = (AreIntrinsicElementTypingsGiven extends true ? LuxIntrinsicElementsInternal[T] : {}) & LuxPureProps<P>;
export type LuxPureProps<P extends Props = Props> = LuxDirectivesRemovedFrom<LuxChildrenRemovedFrom<P>>;
type LuxEnrichedProps<P extends Props = Props> = P & LuxDirectivesAndChildren;
export type LuxDeclareIntrinsicElements<E extends Record<string, AnyObject>> = {
    [T in keyof E]: LuxEnrichedProps<Undepartial<E[T]>>;
};
export type Prop<T extends TagName, K extends keyof LuxIntrinsicElementsInternal[T] | undefined> = LuxIntrinsicElementsInternal[T][NonNullable<K>];
type LuxComponentProps<P extends Props = Props, C extends LuxRenderable = LuxRenderable> = LuxChildrenAddedTo<LuxPureProps<P>, C>;
type LuxComponentIntrinsicProps<T extends TagName = TagName, P extends Props = Props, C extends LuxRenderable = LuxRenderable> = LuxChildrenAddedTo<PropsOf<T, P>, C> & LuxIntrinsicElementsInternal[T];
export type LuxComponentIn<P extends Props = Props, C extends LuxRenderable = LuxRenderable> = [
    LuxComponentProps<P, C>,
    LuxComponentKernelInterface<P, C>
];
type LuxComponentIntrinsicIn<T extends TagName = TagName, P extends Props = Props, C extends LuxRenderable = LuxRenderable> = [
    LuxComponentIntrinsicProps<T, P, C>,
    LuxComponentKernelIntrinsicInterface<T, P, C>
];
export type LuxComponentOut = Exclude<LuxRenderable | Promise<LuxRenderable>, undefined>;
export type LuxComponent<P extends Props = Props, C extends LuxRenderable = LuxRenderable> = FunctionOf<LuxComponentIn<P, C>, LuxComponentOut>;
export type LuxComponentOf<T extends TagName = TagName, P extends Props = Props, C extends LuxRenderable = LuxRenderable> = FunctionOf<LuxComponentIntrinsicIn<T, P, C>, LuxComponentOut>;
type LuxAnyComponent = ReplaceParameter<0, never, LuxComponent<never, never>>;
type LuxElementType = string | LuxAnyComponent;
type LuxTrueElementType = LuxElementType | LuxSpecialKey;
type LuxRawHtmlNodeInnerInterface = Undepartial<{
    content: string;
}>;
type LuxDoctypeNodeInnerInterface = Undepartial<{
    doctype: string;
}>;
type LuxNodeInnerCommonKeys<C extends LuxRenderable = LuxRenderable> = Undepartial<{
    directives: LuxDirectivesLike;
    children: C[];
}>;
type LuxCommentNodeInnerInterface = LuxNodeInnerCommonKeys;
type LuxFragmentNodeInnerInterface = LuxNodeInnerCommonKeys;
type LuxContextNodeInnerInterface = Merge<LuxNodeInnerCommonKeys, {
    context: LuxActiveContextInterface;
}>;
type LuxAtomicNodeInnerInterface = Merge<LuxNodeInnerCommonKeys, {
    tag: string;
    props?: Nullish<Props>;
}>;
type LuxVirtualNodeInnerInterface<P extends Props = Props, C extends LuxRenderable = LuxRenderable> = Merge<LuxNodeInnerCommonKeys<C>, {
    tag: LuxComponent<P, C>;
    props: LuxPureProps<P>;
}>;
type LuxVirtualNodeInnerExistential = <R>(resolver: <P extends Props, C extends LuxRenderable>(inner: LuxVirtualNodeInnerInterface<P, C>) => R) => R;
type LuxNodeKind = ("html" | "doctype" | "comment" | "fragment" | "context" | "atomic" | "virtual");
type LuxNodeInner<K extends LuxNodeKind = LuxNodeKind> = AssertExtends<AllKeysFrom<LuxNodeKind>, {
    "html": LuxRawHtmlNodeInnerInterface;
    "doctype": LuxDoctypeNodeInnerInterface;
    "comment": LuxCommentNodeInnerInterface;
    "fragment": LuxFragmentNodeInnerInterface;
    "context": LuxContextNodeInnerInterface;
    "atomic": LuxAtomicNodeInnerInterface;
    "virtual": LuxVirtualNodeInnerExistential;
}>[K];
export type LuxNodeInterface<K extends LuxNodeKind = LuxNodeKind> = {
    [L in LuxNodeKind]: {
        type: L;
        inner: LuxNodeInner<L>;
    };
}[K];
export type LuxRenderable = (undefined | null | boolean | string | number | bigint | Function | LuxNodeInterface);
export declare namespace JSX {
    type Element = LuxNodeInterface;
    type ElementChildrenAttribute = LuxChildrenProp;
    type ElementClass = never;
    type ElementType = LuxElementType;
    type IntrinsicAttributes = LuxDirectivesLike;
    type IntrinsicElements = LuxIntrinsicElementsInternal;
}
export declare const $commentKey: unique symbol;
export declare const $fragmentKey: unique symbol;
export declare const $doctypeKey: unique symbol;
export declare const $contextKey: unique symbol;
export declare const $key: unique symbol;
export declare const $with: unique symbol;
type LuxSpecialKey = ({
    [$key]: typeof $commentKey;
} | {
    [$key]: typeof $fragmentKey;
} | {
    [$key]: typeof $doctypeKey;
    [$with]: string | undefined;
} | {
    [$key]: typeof $contextKey;
    [$with]: LuxActiveContextInterface;
});
type LuxFactoryInputsFrom<T extends LuxTrueElementType, P extends Nullish<Props>, C extends LuxRenderable> = [
    T,
    P,
    ...LuxAsyncChildrenOfShape<C>[]
];
type LuxFactoryAtomicInputs<T extends TagName, C extends LuxRenderable> = LuxFactoryInputsFrom<T, LuxNullishDirectivesAnd<PropsOf<T>>, C>;
type LuxFactoryAtomicInputsDistributive<T extends TagName, C extends LuxRenderable> = T extends T ? LuxFactoryAtomicInputs<T, C> : never;
type LuxFactoryAtomicInputsUniversal<C extends LuxRenderable> = LuxFactoryAtomicInputsDistributive<TagName, C>;
type LuxFactoryVirtualInputs<P extends Props, C extends LuxRenderable> = LuxFactoryInputsFrom<LuxComponent<P, C>, LuxDirectivesAnd<NoInfer<P>>, C>;
type LuxFactoryVirtualInputsNullProps<C extends LuxRenderable> = LuxFactoryInputsFrom<LuxComponent<Props, C>, null | undefined, C>;
type LuxFactoryInputs<P extends Props, C extends LuxRenderable> = (LuxFactoryInputsFrom<"", LuxNullishDirectivesAnd<{}>, C> | LuxFactoryInputsFrom<LuxSpecialKey, LuxNullishDirectivesAnd<{}>, C> | LuxFactoryAtomicInputsUniversal<C> | LuxFactoryVirtualInputs<P, C> | LuxFactoryVirtualInputsNullProps<C>);
export declare const $comment: {
    readonly [$key]: typeof $commentKey;
};
export declare const $fragment: {
    readonly [$key]: typeof $fragmentKey;
};
export declare const $doctype: (it: string | undefined) => {
    readonly [$key]: typeof $doctypeKey;
    readonly [$with]: string | undefined;
};
export declare const $context: (it: LuxActiveContextInterface) => {
    readonly [$key]: typeof $contextKey;
    readonly [$with]: LuxActiveContextInterface;
};
export declare function createElement<P extends Props, C extends LuxRenderable>(...inputs: LuxFactoryInputs<P, C>): Promise<LuxNodeInterface>;
export declare const $: typeof createElement;
export declare function getTag(node: LuxNodeInterface): string;
export declare function getProps(node: LuxNodeInterface): Nullish<object>;
export declare function getDirectives(node: LuxNodeInterface): LuxDirectivesLike;
export declare function getChildren(node: LuxNodeInterface): LuxRenderable[] | undefined;
export declare function unsafe<T>(block: (html: (string: string) => LuxRawHtmlNode) => T): T;
export declare function anonymous<F extends Function>(fn: F): F;
export declare class LuxRawHtmlNode implements LuxNodeInterface<"html"> {
    readonly inner: LuxRawHtmlNodeInnerInterface;
    readonly type = "html";
    constructor(inner: LuxRawHtmlNodeInnerInterface);
}
export declare class LuxDoctypeNode implements LuxNodeInterface<"doctype"> {
    readonly inner: LuxDoctypeNodeInnerInterface;
    readonly type = "doctype";
    constructor(inner: LuxDoctypeNodeInnerInterface);
}
export declare class LuxCommentNode implements LuxNodeInterface<"comment"> {
    readonly inner: LuxCommentNodeInnerInterface;
    readonly type = "comment";
    constructor(inner: LuxCommentNodeInnerInterface);
}
export declare class LuxFragmentNode implements LuxNodeInterface<"fragment"> {
    readonly inner: LuxFragmentNodeInnerInterface;
    readonly type = "fragment";
    constructor(inner: LuxFragmentNodeInnerInterface);
}
export declare class LuxContextNode implements LuxNodeInterface<"context"> {
    readonly inner: LuxContextNodeInnerInterface;
    readonly type = "context";
    constructor(inner: LuxContextNodeInnerInterface);
}
export declare class LuxAtomicNode implements LuxNodeInterface<"atomic"> {
    readonly inner: LuxAtomicNodeInnerInterface;
    readonly type = "atomic";
    constructor(inner: LuxAtomicNodeInnerInterface);
}
export declare class LuxVirtualNode<P extends Props, C extends LuxRenderable> implements LuxNodeInterface<"virtual"> {
    readonly type = "virtual";
    readonly inner: LuxVirtualNodeInnerExistential;
    constructor(inner: LuxVirtualNodeInnerInterface<P, C>);
}
type LuxClassesLike = (undefined | null | boolean | string | object | Iterable<LuxClassesLike>);
type LuxAnnotationLike = (undefined | null | boolean | string | Iterable<LuxAnnotationLike>);
declare const $annotation = "_";
declare const $classList = "class:list";
declare const $styleSet = "style:set";
type LuxDirectivesKeys = (typeof $annotation | typeof $classList | typeof $styleSet);
type LuxStyleSetLike = Nullish<Record<string, string>>;
type LuxFullDirectives = AssertExtends<AllKeysFrom<LuxDirectivesKeys>, {
    [$annotation]: LuxAnnotationLike;
    [$classList]: LuxClassesLike;
    [$styleSet]: LuxStyleSetLike;
}>;
export type LuxDirectives = Undepartial<LuxFullDirectives>;
type LuxDirectivesLike = Nullish<LuxDirectives>;
type LuxDirectivesAndChildren = Merge<LuxDirectives, LuxMaybeChildrenProp>;
type LuxDirectivesAnd<P extends Props = Props> = P & LuxDirectivesLike;
type LuxNullishDirectivesAnd<P extends Props = Props> = Nullish<LuxDirectivesAnd<P>>;
type LuxDirectivesRemovedFrom<P extends Props = Props> = Omit<P, LuxDirectivesKeys>;
export declare function withAnnotation(directives: LuxDirectivesLike, newAnnotation: LuxAnnotationLike): LuxDirectives;
export declare function withAnnotationReplacedBy(directives: LuxDirectivesLike, newAnnotation: LuxAnnotationLike): LuxDirectives;
export declare function withClasses(directives: LuxDirectivesLike, newClassList: LuxClassesLike): LuxDirectives;
export declare function withClassesReplacedBy(directives: LuxDirectivesLike, newClassList: LuxClassesLike): LuxDirectives;
export declare function withStyles(directives: LuxDirectivesLike, newStyleSet: LuxStyleSetLike): LuxDirectives;
export declare function withStylesReplacedBy(directives: LuxDirectivesLike, newStyleSet: LuxStyleSetLike): LuxDirectives;
declare const $children = "$$";
type LuxChildrenKey = typeof $children;
type LuxChildrenOfShape<C extends LuxRenderable = LuxRenderable> = undefined | C | C[];
type LuxAsyncChildrenOfShape<C extends LuxRenderable = LuxRenderable> = (undefined | Promise<undefined> | C | Promise<C> | (C | Promise<C>)[] | Promise<(C | Promise<C>)[]>);
type LuxChildren = LuxChildrenOfShape<LuxRenderable>;
type LuxChildrenPropOfShape<C extends LuxRenderable = LuxRenderable> = {
    [$children]: LuxChildrenOfShape<C>;
};
type LuxChildrenProp = LuxChildrenPropOfShape<LuxRenderable>;
type LuxMaybeChildrenProp = Partial<LuxChildrenProp>;
type LuxChildrenAddedTo<P extends Props = Props, C extends LuxRenderable = LuxRenderable> = P & Partial<LuxChildrenPropOfShape<C>>;
type LuxChildrenRemovedFrom<P extends Props = Props> = Omit<P, LuxChildrenKey>;
export declare function childIsEmpty(it: LuxRenderable): boolean;
export declare function childIsDempty(it: LuxRenderable): boolean;
export declare function childIsPrimitive(it: LuxRenderable): boolean;
export declare function childIsDprimitive(it: LuxRenderable): boolean;
export declare function childrenAllEmpty(children: LuxChildren): boolean;
export declare function childrenAllPrimitive(children: LuxChildren): boolean;
export declare function childrenFilterDempty<C extends LuxRenderable>(children: C[]): C[];
export declare function childrenToArray<C extends LuxRenderable>(children: LuxChildrenOfShape<C>): C[];
export declare function demptyChildrenToArray<C extends LuxRenderable>(children: LuxChildrenOfShape<C>): C[];
export declare function flatChildren<C extends LuxRenderable>(childrenren: LuxChildrenOfShape<C>[]): C[];
export declare function flatDemptyChildren<C extends LuxRenderable>(childrenren: LuxChildrenOfShape<C>[]): C[];
export declare function flatAwaitChildren<C extends LuxRenderable>(childrenren: LuxAsyncChildrenOfShape<C>[]): Promise<C[]>;
export declare function flatAwaitDemptyChildren<C extends LuxRenderable>(childrenren: LuxAsyncChildrenOfShape<C>[]): Promise<C[]>;
export declare function joinChildren<C extends LuxRenderable>(children: LuxChildrenOfShape<C>, joiner?: string): string;
type LuxComponentKernelInterface<P extends Props = Props, C extends LuxRenderable = LuxRenderable> = {
    __id: symbol;
    name: string;
    props: LuxPureProps<P>;
    directives: LuxDirectivesLike;
    children: LuxChildrenOfShape<C>;
};
type LuxComponentKernelIntrinsicInterface<T extends TagName = TagName, P extends Props = Props, C extends LuxRenderable = LuxRenderable> = LuxComponentKernelInterface<PropsOf<T, P>, C>;
export type LuxForwardPipeIn<T extends TagName = TagName, P extends Props = Props, C extends LuxRenderable = LuxRenderable> = [
    LuxComponentKernelIntrinsicInterface<T, P, C>["props"],
    LuxComponentKernelIntrinsicInterface<T, P, C>["directives"],
    LuxComponentKernelIntrinsicInterface<T, P, C>["children"]
];
export type LuxForwardPipeOut<T extends TagName = TagName, C extends LuxRenderable = LuxRenderable> = LuxForwardPipeIn<T, {}, C>;
export type LuxForwardPipe<T extends TagName = TagName, P extends Props = Props, C extends LuxRenderable = LuxRenderable> = FunctionOf<LuxForwardPipeIn<T, P, C>, LuxForwardPipeOut<T, C>>;
export declare function forward<T extends TagName, P extends Props, C extends LuxRenderable>(lux: Pick<LuxComponentKernelIntrinsicInterface<T, P, C>, "props" | "directives" | "children">, f?: Nullish<LuxForwardPipe<T, P, C>>): Tail<LuxFactoryAtomicInputs<T, C>>;
type ContextValue = NonNullable<unknown>;
type LuxContextAction = (id: symbol) => void;
type LuxContextAccessor<V extends ContextValue> = (lux: Pick<LuxComponentKernelInterface, "__id">) => Promise<V>;
type LuxActiveContextInterface = {
    push: LuxContextAction;
    pop: LuxContextAction;
};
type LuxContextProp<V extends ContextValue> = {
    "value": V;
};
export declare function createContext<V extends ContextValue>(name?: string): {
    "use": LuxContextAccessor<V>;
    "layer": LuxComponent<LuxContextProp<V>>;
};
type LuxPicoparserComponentRecord = Record<string, LuxComponent<Record<string, string>, LuxRenderable>>;
export declare function picoparserFrom(components: LuxPicoparserComponentRecord): (input: string) => Promise<LuxRenderable[]>;
type Action<T> = FunctionOf<[T], void | Promise<void>>;
type LuxTraverserCallbackFrame = ({
    "at": "text";
    "when"?: never;
    "it": string;
} | {
    "at": "html";
    "when"?: never;
    "it": LuxNodeInterface<"html">;
} | {
    "at": "doctype";
    "when"?: never;
    "it": LuxNodeInterface<"doctype">;
} | {
    "at": "comment";
    "when"?: never;
    "it": LuxNodeInterface<"comment">;
} | {
    "at": "fragment";
    "when": "before" | "amidst" | "after";
    "it": LuxNodeInterface<"fragment">;
} | {
    "at": "context";
    "when": "before" | "amidst" | "after";
    "it": LuxNodeInterface<"context">;
} | {
    "at": "atomic";
    "when": "before" | "amidst" | "after";
    "it": LuxNodeInterface<"atomic">;
} | {
    "at": "virtual";
    "when": "before" | "after";
    "it": LuxNodeInterface<"virtual">;
} | {
    "at": "start" | "end";
    "when"?: never;
    "it"?: never;
});
type LuxTraverserCallback = Action<LuxTraverserCallbackFrame>;
export declare abstract class LuxTraverser<T> {
    #private;
    abstract readonly run: LuxTraverserCallback;
    protected readonly id: symbol;
    protected state: T;
    protected parentChain: LuxParentChain;
    constructor(initialState: T);
    traverse: (children: LuxChildren) => Promise<T>;
}
declare const TrailingSlashModes: readonly ["none", "compact", "comfortable", "spacious"];
type LuxTrailingSlashMode = (typeof TrailingSlashModes)[number];
type LuxParentChain = LuxNodeInterface[];
type LuxHtmlEscapes = Record<string, string>;
type LuxRendererPageRecord = Record<string, LuxComponent<{}, undefined>>;
type LuxRendererCookedPageRecord = Record<string, string>;
type LuxRendererSettings = {
    "additionalEscapes": LuxHtmlEscapes;
    "allCapsDoctype": boolean;
    "finalNewline": boolean;
    "indentationString": string;
    "indentHtmlTag": boolean;
    "newlineString": string;
    "trailingSlash": LuxTrailingSlashMode;
};
export declare function render(children: LuxChildren, settings?: Partial<LuxRendererSettings>): Promise<string>;
export declare function renderSite(pages: LuxRendererPageRecord, settings?: Partial<LuxRendererSettings> | undefined): Promise<LuxRendererCookedPageRecord>;
export declare function runSite(pages: LuxRendererPageRecord, settings: Partial<LuxRendererSettings> | undefined, callback: (fileName: string, contents: string) => void | Promise<void>): Promise<void>;
export {};
