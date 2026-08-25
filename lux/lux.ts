import { parseXml,
         XmlDocument,
         XmlElement,
         XmlNode,
         XmlText }          from "@rgrove/parse-xml";
import { Fail,
         Ok,
         cached,
         panic,
         typeOf }           from "./helpers/misc.ts";
import { AllKeysFrom,
         AllKeysOf,
         AnyObject,
         AssertExtends,
         ExtractWhereKeyIs,
         FunctionOf,
         Nullish,
         ReplaceParameter,
         Spread,
         Tail,
         Undepartial,
         unreachable }      from "./helpers/types.ts";
import * as Compare         from "./helpers/compare.ts";
import * as Display         from "./helpers/display.ts";
import * as Iterable        from "./helpers/iterable.ts";
import * as List            from "./helpers/list.ts";
import * as Record          from "./helpers/record.ts";
import * as Schema          from "./helpers/schema.ts";
import * as Text            from "./helpers/text.ts";



/*╶───────────────────────────────────────────╴*\
│                                               │
│        %%%%%    %%%%    %%%%%    %%%%%%       │
│       %%       %%  %%   %%  %%   %%           │
│       %%       %%  %%   %%%%%    %%%%%        │
│       %%       %%  %%   %%  %%   %%           │
│        %%%%%    %%%%    %%  %%   %%%%%%       │
│                                               │
\*╶───────────────────────────────────────────╴*/



export interface LuxIntrinsicElements {}

type LuxIntrinsicElementsDefault = Record<string, AnyObject>;

type AreIntrinsicElementTypingsGiven = (
	{} extends LuxIntrinsicElements ?
	false :
	true
);

type LuxIntrinsicElementsInternal = (
	AreIntrinsicElementTypingsGiven extends true ?
	LuxIntrinsicElements :
	LuxIntrinsicElementsDefault
);

export type TagName = Extract<keyof LuxIntrinsicElementsInternal, string>;

export type Props    = object;
export type AnyProps = AnyObject;

export type PropsOf<
	T extends TagName,
	P extends Props = Props,
> = LuxIntrinsicElementsInternal[T] & LuxPureProps<P>;

export type LuxPureProps<
	P extends Props = Props,
> = LuxDirectivesRemovedFrom<LuxChildrenRemovedFrom<P>>;

type LuxEnrichedProps<
	P extends Props = Props,
> = P & LuxDirectivesAndChildren;

export type LuxDeclareIntrinsicElements<
	E extends Record<string, AnyObject>,
	G extends Record<string, unknown> = {},
> = {
	[T in keyof E]: LuxEnrichedProps<Undepartial<E[T] & G>>;
};

export type Prop<
	T extends TagName,
	K extends keyof LuxIntrinsicElementsInternal[T] | undefined,
> = LuxIntrinsicElementsInternal[T][NonNullable<K>];

type LuxComponentProps<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAddedTo<LuxPureProps<P>, C>;

type LuxComponentIntrinsicProps<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAddedTo<PropsOf<T, P>, C> & LuxIntrinsicElementsInternal[T];

export type LuxComponentIn<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = [
	LuxComponentProps<P, C>,
	LuxComponentKernelInterface<P, C>,
];

type LuxComponentIntrinsicIn<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = [
	LuxComponentIntrinsicProps<T, P, C>,
	LuxComponentKernelIntrinsicInterface<T, P, C>,
];

export type LuxComponentOut = Exclude<
	LuxRenderable | Promise<LuxRenderable>,
	undefined | Promise<undefined>
>;

export type LuxComponent<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = FunctionOf<LuxComponentIn<P, C>, LuxComponentOut>;

export type LuxComponentOf<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = FunctionOf<LuxComponentIntrinsicIn<T, P, C>, LuxComponentOut>;

type LuxAnyComponent = ReplaceParameter<0, never, LuxComponent<never, never>>;

type LuxElementType     = string | LuxAnyComponent;
type LuxTrueElementType = LuxElementType | LuxSpecialKey;

type LuxRawHtmlNodeInnerInterface = Undepartial<{
	content: string;
}>;

type LuxDoctypeNodeInnerInterface = Undepartial<{
	doctype: string;
}>;

type LuxNodeInnerCommonKeys<
	C extends LuxRenderable = LuxRenderable,
> = Undepartial<{
	directives: LuxDirectivesLike;
	children:   C[];
}>;

type LuxCommentNodeInnerInterface = LuxNodeInnerCommonKeys;

type LuxFragmentNodeInnerInterface = LuxNodeInnerCommonKeys;

type LuxContextNodeInnerInterface = Spread<LuxNodeInnerCommonKeys, {
	context: LuxActiveContextInterface;
}>;

type LuxAtomicNodeInnerInterface = Spread<LuxNodeInnerCommonKeys, {
	tag:    string;
	props?: Nullish<Props>;
}>;

type LuxVirtualNodeInnerInterface<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = Spread<LuxNodeInnerCommonKeys<C>, {
	tag:      LuxComponent<P, C>;
	props:    LuxPureProps<P>;
	children: C[];
}>;

type LuxVirtualNodeInnerExistential = <R>(
	resolver: <P extends Props, C extends LuxRenderable>(
		inner: LuxVirtualNodeInnerInterface<P, C>,
	) => R,
) => R;

type LuxNodeKind = (
	| "html"
	| "doctype"
	| "comment"
	| "fragment"
	| "context"
	| "atomic"
	| "virtual"
);

type LuxNodeInner<
	K extends LuxNodeKind = LuxNodeKind,
> = AssertExtends<AllKeysFrom<LuxNodeKind>, {
	"html":     LuxRawHtmlNodeInnerInterface;
	"doctype":  LuxDoctypeNodeInnerInterface;
	"comment":  LuxCommentNodeInnerInterface;
	"fragment": LuxFragmentNodeInnerInterface;
	"context":  LuxContextNodeInnerInterface;
	"atomic":   LuxAtomicNodeInnerInterface;
	"virtual":  LuxVirtualNodeInnerExistential;
}>[K];

export type LuxNodeInterface<
	K extends LuxNodeKind = LuxNodeKind,
> = {
	[L in LuxNodeKind]: {
		type:  L;
		inner: LuxNodeInner<L>;
	};
}[K];

export type LuxRenderable = (
	| undefined
	| null
	| boolean
	| string
	| number
	| bigint
	| Function
	| LuxNodeInterface
);

export namespace JSX {
	export type Element                  = LuxComponentOut;
	export type ElementChildrenAttribute = LuxChildrenProp;
	export type ElementClass             = never;
	export type ElementType              = LuxElementType;
	export type IntrinsicAttributes      = LuxDirectivesLike;
	export type IntrinsicElements        = LuxIntrinsicElementsInternal;
}



/*╶──────────────────────────────────────────────────────────────────────╴*\
│                                                                          │
│       %%%%%    %%%%%%    %%%%%   %%%%%%    %%%%%   %%%%%%    %%%%%       │
│       %%  %%   %%       %%         %%     %%       %%       %%           │
│       %%%%%    %%%%%    %% %%%     %%     %%       %%%%%     %%%%        │
│       %%  %%   %%       %%  %%     %%     %%       %%           %%       │
│       %%  %%   %%%%%%    %%%%    %%%%%%    %%%%%   %%%%%%   %%%%%        │
│                                                                          │
\*╶──────────────────────────────────────────────────────────────────────╴*/



function luxRegex(
	flags:   string,
	pattern: string,
): (moreFlags?: string) => RegExp {
	const regex = new RegExp(pattern, flags);
	return function(moreFlags = "") {
		return new RegExp(regex, flags + moreFlags);
	};
}


namespace LuxRegex {
	export const annotationSegmentBorder = luxRegex("",
		"(?<!"        /* preceded by not:                                 */ +
			"^"       /*     beginning of text (so that `split()` doesn't
			.                capture an empty string right at the start)  */ +
		")"           /* end,                                             */ +
		"(?="         /* followed by:                                     */ +
			"[#.]"    /*     literal `#` (ID segment)
			.                or literal `.` (class segment)               */ +
		")"           /* end. (the actual capture is an empty string)     */ ,
	);

	// https://html.spec.whatwg.org/multipage/syntax.html#attributes-2
	export const attributeName = luxRegex("u",
		"^"                  /* beginning of text,                        */ +
		"[^"                 /* then not one of:                          */ +
			"\\x00-\\x20"    /*     ASCII controls/whitespace,            */ +
			'"'              /*     literal `"`,                          */ +
			"'"              /*     literal `'`,                          */ +
			">"              /*     literal `>`,                          */ +
			"/"              /*     literal `/`,                          */ +
			"="              /*     or literal `=`                        */ +
		"]+"                 /* end,                                      */ +
		"$"                  /* then end of text.                         */ ,
	);

	// https://developer.mozilla.org/en-US/docs/Glossary/Character_reference
	export const characterReference = luxRegex("",
		"^"                        /* beginning of text,                  */ +
		"&"                        /* then literal `&`,                   */ +
		"(?:"                      /* then:                               */ +
			"["                    /*     one of:                         */ +
				"A-Za-z0-9"        /*         ASCII letters/digits        */ +
			"]+"                   /*     end, some number of times
			.                             (named character references),   */ +
			"|#"                   /*     or else literal `#`,            */ +
			"(?<decimal>"          /*     then a group called “decimal”   */ +
				"["                /*         with one of:                */ +
					"0-9"          /*             ASCII digits            */ +
				"]+"               /*         end, some number of times   */ +
			")"                    /*     end
			.                             (decimal character references), */ +
			"|#"                   /*     or else literal `#`,            */ +
			"[xX]"                 /*     then letter `x` ignoring case,  */ +
			"(?<hex>"              /*     then a group called “hex”       */ +
				"["                /*         with one of:                */ +
					"0-9A-Fa-f"    /*             ASCII hex digits        */ +
				"]+"               /*         end, some number of times   */ +
			")"                    /*     end (hex character references)  */ +
		")"                        /* end,                                */ +
		";"                        /* then literal `;`,                   */ +
		"$"                        /* then end of text.                   */ ,
	);

	export const directivesSlot = luxRegex("",
		"[&*]"    /* literal `&` (parent from the virtual ones only),
		.            or literal `*` (atomic or virtual parent),           */ +
		"\\+*"    /* then literal `+`, any number of times.               */ ,
	);

	// https://dom.spec.whatwg.org/#namespaces
	export const tagName = luxRegex("u",
		"^"                         /* beginning of text,                 */ +
		"(?:"                       /* then:                              */ +
			"[A-Za-z]"              /*     an ASCII letter,               */ +
			"[^"                    /*     then not one of:               */ +
				"\\x00-\\x20"       /*         ASCII controls/whitespace, */ +
				"/"                 /*         literal `/`,               */ +
				">"                 /*         or literal `>`             */ +
			"]*"                    /*     end, any number of times       */ +
		")"                         /* end,                               */ +
		"|(?:"                      /* or else:                           */ +
			"(?:"                   /*     the following:                 */ +
				":"                 /*         literal `:`,               */ +
				"|_"                /*         or else literal `_`,       */ +
				"|[^\\x00-\\x7f]"   /*         or else non-ASCII          */ +
			")"                     /*     end,                           */ +
			"(?:"                   /*     then:                          */ +
				"["                 /*         one of:                    */ +
					"A-Za-z0-9"     /*             ASCII letters/digits,  */ +
					"."             /*             literal `.`,           */ +
					":"             /*             literal `:`,           */ +
					"_"             /*             literal `_`,           */ +
					"-"             /*             or literal `-`         */ +
				"]"                 /*         end,                       */ +
				"|[^\\x00-\\x7f]"   /*         or else non-ASCII          */ +
			")*"                    /*     end, any number of times       */ +
		")"                         /* end,                               */ +
		"$"                         /* then end of text.                  */ ,
	);
}



/*╶──────────────────────────────────────────────────────────────────────╴*\
│                                                                          │
│       %%%%%%    %%%%     %%%%%   %%%%%%    %%%%    %%%%%    %%  %%       │
│       %%       %%  %%   %%         %%     %%  %%   %%  %%    %%%%        │
│       %%%%%    %%%%%%   %%         %%     %%  %%   %%%%%      %%         │
│       %%       %%  %%   %%         %%     %%  %%   %%  %%     %%         │
│       %%       %%  %%    %%%%%     %%      %%%%    %%  %%     %%         │
│                                                                          │
\*╶──────────────────────────────────────────────────────────────────────╴*/



export const $commentKey:  unique symbol = Symbol("$comment");
export const $fragmentKey: unique symbol = Symbol("$fragment");
export const $doctypeKey:  unique symbol = Symbol("$doctype");
export const $contextKey:  unique symbol = Symbol("$context");

export const $key:  unique symbol = Symbol("$key");
export const $with: unique symbol = Symbol("$with");

type LuxSpecialKey = (
	| {
		[$key]:  typeof $commentKey;
	}
	| {
		[$key]:  typeof $fragmentKey;
	}
	| {
		[$key]:  typeof $doctypeKey;
		[$with]: string | undefined;
	}
	| {
		[$key]:  typeof $contextKey;
		[$with]: LuxActiveContextInterface;
	}
);

type LuxFactoryInputsFrom<
	T extends LuxTrueElementType,
	P extends Nullish<Props>,
	C extends LuxRenderable,
> = [
	T,
	P,
	...LuxAsyncChildrenOfShape<C>[],
];

type LuxFactoryAtomicInputs<
	T extends TagName,
	C extends LuxRenderable,
> = LuxFactoryInputsFrom<T, LuxNullishDirectivesAnd<PropsOf<T>>, C>;

type LuxFactoryAtomicInputsDistributive<
	T extends TagName,
	C extends LuxRenderable,
> = T extends T ? LuxFactoryAtomicInputs<T, C> : never;

type LuxFactoryAtomicInputsUniversal<
	C extends LuxRenderable,
> = LuxFactoryAtomicInputsDistributive<TagName, C>;

type LuxFactoryVirtualInputs<
	P extends Props,
	C extends LuxRenderable,
> = LuxFactoryInputsFrom<LuxComponent<P, C>, LuxDirectivesAnd<NoInfer<P>>, C>;

type LuxFactoryVirtualInputsOpaqueProps<
	P extends Props,
	C extends LuxRenderable,
> = LuxFactoryInputsFrom<LuxComponent<P, C>, LuxDirectivesAnd<Props>, C>;

type LuxFactoryVirtualInputsNullProps<
	C extends LuxRenderable,
> = LuxFactoryInputsFrom<LuxComponent<Props, C>, null | undefined, C>;

type LuxFactoryInputs<
	P extends Props,
	C extends LuxRenderable,
> = (
	| LuxFactoryInputsFrom<"", LuxNullishDirectivesAnd<{}>, C>
	| LuxFactoryInputsFrom<LuxSpecialKey, LuxNullishDirectivesAnd<{}>, C>
	| LuxFactoryAtomicInputsUniversal<C>
	| LuxFactoryVirtualInputs<P, C>
	| LuxFactoryVirtualInputsNullProps<C>
);


export const $comment = {
	[$key]: $commentKey,
} as const satisfies LuxSpecialKey;

export const $fragment = {
	[$key]: $fragmentKey,
} as const satisfies LuxSpecialKey;

export const $doctype = (it?: string | undefined) => ({
	[$key]:  $doctypeKey,
	[$with]: it,
} as const satisfies LuxSpecialKey);

export const $context = (it: LuxActiveContextInterface) => ({
	[$key]:  $contextKey,
	[$with]: it,
} as const satisfies LuxSpecialKey);


async function createPrimitiveElement<
	C extends LuxRenderable,
>(...inputs: ExtractWhereKeyIs<
	0,
	string | LuxSpecialKey,
	LuxFactoryInputs<Props, C>
>): Promise<LuxNodeInterface> {
	const [tag, props, ...childrenren] = inputs;
	const cleansedProps = cleanseDirectives(props ?? {});
	const directives    = isolateDirectives(props);
	const children      = await demptyChildrenToAwaitedArray(childrenren);
	return (
		tag === "" ? (
			new LuxFragmentNode({
				directives: directives,
				children:   children,
			})
		) : typeof tag === "string" ? (
			new LuxAtomicNode({
				tag:        tag,
				props:      cleansedProps,
				directives: directives,
				children:   children,
			})
		) : tag[$key] === $contextKey ? (
			new LuxContextNode({
				directives: directives,
				children:   children,
				context:    tag[$with],
			})
		) : tag[$key] === $commentKey ? (
			new LuxCommentNode({
				directives: directives,
				children:   children,
			})
		) : tag[$key] === $doctypeKey ? (
			new LuxDoctypeNode({
				doctype: tag[$with],
			})
		) : tag[$key] === $fragmentKey ? (
			new LuxFragmentNode({
				directives: directives,
				children:   children,
			})
		) : Fail(LuxError.createElementWrongTypes({
			"tag":       unreachable(tag),
			"props":     props,
			"tagType":   typeOf(tag),
			"propsType": typeOf(props),
		}))
	);
}


async function createVirtualElement<
	P extends Props,
	C extends LuxRenderable,
>(...inputs: ExtractWhereKeyIs<
	0,
	Function,
	LuxFactoryInputs<P, C>
>): Promise<LuxNodeInterface> {
	const alsoInputs: (
		| LuxFactoryVirtualInputsNullProps<C>
		| LuxFactoryVirtualInputsOpaqueProps<P, C>
	) = inputs;
	const [ , props, ...childrenren] = inputs;
	const [tag, alsoProps]           = alsoInputs;
	const directives = isolateDirectives(props);
	const children   = await demptyChildrenToAwaitedArray(childrenren);
	return (
		props == null && alsoProps == null ? (
			new LuxVirtualNode({
				tag:        tag,
				directives: directives,
				children:   children,
				props:      {},
			})
		) :
		props == null || alsoProps == null ? (
			panic(LuxParadox.createElementNullProps())
		) : (
			new LuxVirtualNode({
				tag:        tag,
				directives: directives,
				children:   children,
				props:      cleanseDirectives<P>(props),
			})
		)
	);
}


export function createElement<
	P extends Props,
	C extends LuxRenderable,
>(...inputs: LuxFactoryInputs<P, C>): Promise<LuxNodeInterface> {
	const [tag, props] = inputs;
	return (
		tag == null || (
			props != null && (
				typeof props !== "object" || !Record.isPlain(props)
			)
		) ? (
			Fail(LuxError.createElementWrongTypes({
				"tag":       tag,
				"props":     props,
				"tagType":   typeOf(tag),
				"propsType": typeOf(props),
			}))
		) : (
			typeof tag === "function" ? createVirtualElement(...inputs) :
			typeof tag === "string"  ||
			typeof tag === "object"   ? createPrimitiveElement(...inputs) :
			Fail(LuxError.createElementWrongTypes({
				"tag":       unreachable(tag),
				"props":     unreachable(props),
				"tagType":   typeOf(tag),
				"propsType": typeOf(props),
			}))
		)
	);
}


export const $ = createElement;



/*╶───────────────────────────────────────────╴*\
│                                               │
│       %%  %%    %%%%    %%%%%    %%%%%%       │
│       %%% %%   %%  %%   %%  %%   %%           │
│       %%%%%%   %%  %%   %%  %%   %%%%%        │
│       %% %%%   %%  %%   %%  %%   %%           │
│       %%  %%    %%%%    %%%%%    %%%%%%       │
│                                               │
\*╶───────────────────────────────────────────╴*/



export function getTag(node: LuxNodeInterface): string {
	return (
		node.type === "atomic"  ? node.inner.tag :
		node.type === "virtual" ? node.inner(it => it.tag.name) :
		""
	);
}


export function getProps(node: LuxNodeInterface): Nullish<object> {
	return (
		node.type === "atomic"  ? node.inner.props :
		node.type === "virtual" ? node.inner(it => it.props) :
		undefined
	);
}


export function getDirectives(node: LuxNodeInterface): LuxDirectivesLike {
	return (
		node.type === "comment"  ||
		node.type === "fragment" ||
		node.type === "atomic"   ||
		node.type === "context"   ? node.inner.directives :
		node.type === "virtual"   ? node.inner(it => it.directives) :
		undefined
	);
}


export function getChildren(
	node: LuxNodeInterface,
): LuxRenderable[] | undefined {
	return (
		node.type === "comment"  ||
		node.type === "fragment" ||
		node.type === "atomic"   ||
		node.type === "context"   ? node.inner.children :
		node.type === "virtual"   ? node.inner(it => it.children) :
		undefined
	);
}


export function anonymous<F extends Function>(fn: F): F {
	return fn;
}


function rawHtml(string: string): LuxRawHtmlNode {
	return new LuxRawHtmlNode({ content: string });
}


export function unsafe<T>(block: (html: typeof rawHtml) => T): T {
	return block(rawHtml);
}


function run(
	id:   symbol,
	node: LuxNodeInterface,
): Promise<Exclude<LuxRenderable, undefined>> {
	return (
		node.type !== "virtual" ? Ok(node) : node.inner(async ({
			tag,
			props,
			directives,
			children,
		}) => {
			const extendedProps = {
				...props,
				[$children]: children,
			};
			const lux = new LuxComponentKernel({
				__id:       id,
				name:       getTag(node),
				props:      props,
				children:   children,
				directives: isolateDirectives(directives),
			});
			const result = await tag(extendedProps, lux);
			return (
				result === undefined ?
				Fail(LuxError.componentReturnedUndefined({
					"tag": getTag(node),
					"lux": lux,
					"fn":  tag,
				})) :
				result
			);
		})
	);
}


export class LuxRawHtmlNode implements LuxNodeInterface<"html"> {
	readonly type = "html";
	constructor(readonly inner: LuxRawHtmlNodeInnerInterface) {}
}


export class LuxDoctypeNode implements LuxNodeInterface<"doctype"> {
	readonly type = "doctype";
	constructor(readonly inner: LuxDoctypeNodeInnerInterface) {}
}


export class LuxCommentNode implements LuxNodeInterface<"comment"> {
	readonly type = "comment";
	constructor(readonly inner: LuxCommentNodeInnerInterface) {}
}


export class LuxFragmentNode implements LuxNodeInterface<"fragment"> {
	readonly type = "fragment";
	constructor(readonly inner: LuxFragmentNodeInnerInterface) {}
}


export class LuxContextNode implements LuxNodeInterface<"context"> {
	readonly type = "context";
	constructor(readonly inner: LuxContextNodeInnerInterface) {}
}


export class LuxAtomicNode implements LuxNodeInterface<"atomic"> {
	readonly type = "atomic";
	constructor(readonly inner: LuxAtomicNodeInnerInterface) {}
}


export class LuxVirtualNode<
	P extends Props,
	C extends LuxRenderable,
> implements LuxNodeInterface<"virtual"> {
	readonly type = "virtual";
	readonly inner: LuxVirtualNodeInnerExistential;

	constructor(inner: LuxVirtualNodeInnerInterface<P, C>) {
		this.inner = resolver => resolver(inner);
	}
}



/*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                                     │
│        %%%%    %%  %%   %%  %%    %%%%    %%%%%%    %%%%    %%%%%%   %%%%%%    %%%%    %%  %%       │
│       %%  %%   %%% %%   %%% %%   %%  %%     %%     %%  %%     %%       %%     %%  %%   %%% %%       │
│       %%%%%%   %%%%%%   %%%%%%   %%  %%     %%     %%%%%%     %%       %%     %%  %%   %%%%%%       │
│       %%  %%   %% %%%   %% %%%   %%  %%     %%     %%  %%     %%       %%     %%  %%   %% %%%       │
│       %%  %%   %%  %%   %%  %%    %%%%      %%     %%  %%     %%     %%%%%%    %%%%    %%  %%       │
│                                                                                                     │
\*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*/



const AnnotationSigils = ["~", "=", "|", "^", "<", ">", "$"] as const;

const AnnotationPlaceholderCharacters = ["&", "*", "+"] as const;

const AnnotationBannedCharacters = [
	...AnnotationSigils,
	...AnnotationPlaceholderCharacters,
] as const;

type LuxAnnotationSigils = (typeof AnnotationSigils)[number];

export type LuxAnnotationLike = (
	| undefined
	| null
	| boolean
	| string
	| Iterable<LuxAnnotationLike>
);

type LuxAnnotationIntermediate = string[];

type LuxDesigiledAnnotation = {
	"annotation": string;
	"metadata"?:  Nullish<Partial<LuxNodeMetadata>>;
};

type LuxAnnotationNames = {
	"id"?:     Nullish<string>;
	"classes": string[];
};

type LuxParsedAnnotation = Spread<LuxAnnotationNames, {
	"metadata"?: Nullish<Partial<LuxNodeMetadata>>;
}>;

const SigilMeanings: Record<string, Partial<LuxNodeMetadata>> = {
	"~": { "layout": "inline" },
	"=": { "layout": "inlineBlock" },
	"|": { "layout": "block" },
	"^": { "attributes": "spacious" },
	"<": { "left": true },
	">": { "right": true },
	"$": { "newline": true },
} satisfies AllKeysFrom<
	LuxAnnotationSigils,
	Partial<LuxNodeMetadata>
>;


function annotationFrom(
	source: LuxAnnotationLike,
): LuxAnnotationIntermediate {
	return (
		source == null             ? [] :
		source === false           ? [] :
		source === true            ? [".&"] :
		typeof source === "string" ? source.trim().split(/\s+/) :
		[...source].flatMap(annotationFrom)
	);
}


function desigilAnnotation(state: {
	"annotation": string;
	"metadata"?:  Partial<LuxNodeMetadata>;
}): LuxDesigiledAnnotation {
	const { annotation, metadata } = state;
	if (annotation === "") {
		return state;
	} else {
		const maybeMeaningOfFirst = SigilMeanings[annotation.at(0)  ?? ""];
		const maybeMeaningOfLast  = SigilMeanings[annotation.at(-1) ?? ""];
		return (
			maybeMeaningOfFirst != null ?
			desigilAnnotation({
				"annotation": annotation.slice(1),
				"metadata":   { ...metadata, ...maybeMeaningOfFirst }
			}) :
			maybeMeaningOfLast != null ?
			desigilAnnotation({
				"annotation": annotation.slice(0, -1),
				"metadata":   { ...metadata, ...maybeMeaningOfLast }
			}) :
			state
		);
	}
}


function parseAnnotationSegments(
	annotation: string,
): Promise<LuxAnnotationNames> {
	if (annotation === "") {
		return Ok({ "classes": [] });
	} else {
		return Iterable.promiseReduce<string, LuxAnnotationNames>(
			annotation.split(LuxRegex.annotationSegmentBorder("g")),
			(state, segment) => {
				const { id, classes } = state;
				return (
					segment.startsWith("#") ? (
						id != null ? Fail(LuxError.multipleIds({
							"annotation": annotation,
						})) : Ok({
							...state,
							"id": Text.deprefix("#", segment) || "&",
						})
					) : Ok({
						...state,
						"classes": [
							...classes,
							Text.deprefix(".", segment) || "&",
						],
					})
				);
			},
			Ok({ "classes": [] }),
		);
	}
}


async function parseAnnotationSingle(
	annotation: string,
): Promise<LuxParsedAnnotation> {
	const {
		"annotation": desigiledAnnotation,
		"metadata":   metadata,
	} = desigilAnnotation({ "annotation": annotation });
	return {
		...await parseAnnotationSegments(desigiledAnnotation),
		"metadata": metadata,
	};
}


function parseAnnotation(
	source: LuxAnnotationLike,
): Promise<LuxParsedAnnotation> {
	return Iterable.promiseReduce<string, LuxParsedAnnotation>(
		annotationFrom(source),
		async (state, it) => {
			const {
				"id":       currentId,
				"classes":  currentClasses,
				"metadata": currentMetadata,
			} = state;
			const {
				"id":       nextId,
				"classes":  nextClasses,
				"metadata": nextMetadata,
			} = await parseAnnotationSingle(it);
			return (
				currentId != null && nextId != null ?
				Fail(LuxError.multipleIds({ "annotation": source })) :
				Ok({
					"id":       (    currentId        ?? nextId ),
					"classes":  [ ...currentClasses,  ...nextClasses ],
					"metadata": { ...currentMetadata, ...nextMetadata },
				})
			);
		},
		Ok({ "classes": [] }),
	);
}



/*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                                     │
│       %%%%%    %%%%%%   %%%%%    %%%%%%    %%%%%   %%%%%%   %%%%%%   %%  %%   %%%%%%    %%%%%       │
│       %%  %%     %%     %%  %%   %%       %%         %%       %%     %%  %%   %%       %%           │
│       %%  %%     %%     %%%%%    %%%%%    %%         %%       %%     %%  %%   %%%%%     %%%%        │
│       %%  %%     %%     %%  %%   %%       %%         %%       %%      %%%%    %%           %%       │
│       %%%%%    %%%%%%   %%  %%   %%%%%%    %%%%%     %%     %%%%%%     %%     %%%%%%   %%%%%        │
│                                                                                                     │
\*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*/



const $annotation = "_";
const $classList  = "class:list";
const $styleSet   = "style:set";

type LuxDirectivesKeys = (
	| typeof $annotation
	| typeof $classList
	| typeof $styleSet
);

type LuxClassesLike = (
	| undefined | null | boolean
	| string
	| object
	| Iterable<LuxClassesLike>
);

type LuxStyleSetLike = (
	| undefined | null | boolean
	| Record<string, undefined | null | boolean | string | number | bigint>
);

type LuxClassesIntermediate = string[];

type LuxFullDirectives = AssertExtends<AllKeysFrom<LuxDirectivesKeys>, {
	[$annotation]: LuxAnnotationLike;
	[$classList]:  LuxClassesLike;
	[$styleSet]:   LuxStyleSetLike;
}>;

type LuxDirectives            = Undepartial<LuxFullDirectives>;
export type LuxDirectivesLike = Nullish<LuxDirectives>;

type LuxDirectivesAndChildren = Spread<LuxDirectives, LuxMaybeChildrenProp>;

type LuxUnpackedDirectives = Spread<LuxParsedAnnotation, {
	"styles"?: LuxStyleSetLike;
}>;

type LuxDirectivesAnd<
	P extends Props = Props,
> = P & LuxDirectivesLike;

type LuxNullishDirectivesAnd<
	P extends Props = Props,
> = Nullish<LuxDirectivesAnd<P>>;

type LuxDirectivesRemovedFrom<
	P extends Props = Props,
> = Omit<P, LuxDirectivesKeys>;


export function withAnnotation(
	directives:    LuxDirectivesLike,
	newAnnotation: LuxAnnotationLike,
): LuxDirectives {
	return { ...directives, [$annotation]: newAnnotation };
}


export function withAnnotationPlus(
	directives:    LuxDirectivesLike,
	newAnnotation: LuxAnnotationLike,
): LuxDirectives {
	const annotation = directives?.[$annotation];
	return {
		...directives,
		[$annotation]: [annotation, newAnnotation],
	};
}


export function withClasses(
	directives:   LuxDirectivesLike,
	newClassList: LuxClassesLike,
): LuxDirectives {
	return { ...directives, [$classList]: newClassList };
}


export function withClassesPlus(
	directives:   LuxDirectivesLike,
	newClassList: LuxClassesLike,
): LuxDirectives {
	const classList = directives?.[$classList];
	return {
		...directives,
		[$classList]: [classList, newClassList],
	};
}


export function withStyles(
	directives:  LuxDirectivesLike,
	newStyleSet: LuxStyleSetLike,
): LuxDirectives {
	return { ...directives, [$styleSet]: newStyleSet };
}


export function withStylesPlus(
	directives:  LuxDirectivesLike,
	newStyleSet: LuxStyleSetLike,
): LuxDirectives {
	const styleSet = directives?.[$styleSet];
	return {
		...directives,
		[$styleSet]: mergeStyles(styleSet, newStyleSet),
	};
}


function classesFromObject(source: object): LuxClassesIntermediate {
	const sourceList: [string, unknown][] = Object.entries(source);
	return (
		sourceList
		.filter(([, value]) => Boolean(value))
		.map(([key, ]) => key)
	);
}


function classesFromString(source: string): LuxClassesIntermediate {
	return source.trim().split(/\s+/);
}


async function classesFrom({
	source,
	tag,
}: {
	"source": LuxClassesLike;
	"tag":    string;
}): Promise<LuxClassesIntermediate> {
	return (
		source == null              ? Ok([]) :
		typeof source === "boolean" ? Ok([]) :
		typeof source === "string"  ? Ok(classesFromString(source)) :
		typeof source === "object"  ? (
			Symbol.iterator in source ?
			(await Promise.all(
				[...source].map(it => classesFrom({
					"source": it,
					"tag":    tag,
				}))
			)).flat() :
			Record.isPlain(source) ?
			Ok(classesFromObject(source)) :
			Fail(LuxError.classListWrongType({
				"tag":   tag,
				"type":  typeOf(source),
				"value": source,
			}))
		) :
		Fail(LuxError.classListWrongType({
			"tag":   tag,
			"type":  typeOf(source),
			"value": unreachable(source),
		}))
	);
}


function classesToString(
	classes: LuxClassesIntermediate,
): string | undefined {
	const trimmedClasses = (
		classes
		.map(it => it.trim())
		.filter(it => it !== "")
	);
	return (
		trimmedClasses.length === 0 ?
		undefined :
		Iterable.nub(trimmedClasses).toSorted().join(" ")
	);
}


function mergeStyles(
	first:  LuxStyleSetLike,
	second: LuxStyleSetLike,
): LuxStyleSetLike {
	const firstIsObject  = typeof first  === "object" && first  !== null;
	const secondIsObject = typeof second === "object" && second !== null;
	return (
		firstIsObject && secondIsObject ? { ...first, ...second } :
		firstIsObject                   ? first :
		secondIsObject                  ? second :
		undefined
	);
}


async function styleObjectToString({
	styles,
	tag,
}: {
	"styles": object;
	"tag":    string;
}): Promise<string> {
	const styleEntries: [string, unknown][] = Object.entries(styles);
	const verifiedStyles = await Promise.all(
		styleEntries.map(([key, value]) => (
			// same here - out of scope to validate the keys and
			// values. we can, though - must, even - check that the
			// value is a primitive. nullean values get filtered out,
			// string-likes get preserved.
			value == null ||
			typeof value === "boolean" ?
			Ok(undefined) :
			typeof value === "string" ||
			typeof value === "number" ||
			typeof value === "bigint" ?
			Ok([key, String(value).trim()] as const) :
			Fail(LuxError.styleSetHasNonPrimitive({
				"key":   key,
				"tag":   tag,
				"type":  typeOf(value),
				"value": value,
			}))
		))
	);
	return (
		verifiedStyles
		.filter(it => it != null)
		.toSorted(Compare.by(([key, ]) => key))
		.map(([key, value]) => (
			`${key.trim().replaceAll("_", "-")}: ${value.trim()}`
		))
		.join("; ")
	);
}


function stylesToString({
	styles,
	tag,
}: {
	"styles": NonNullable<LuxStyleSetLike>;
	"tag":    string;
}): Promise<Nullish<string>> {
	return (
		typeof styles === "boolean" ? Ok(undefined) :
		typeof styles === "object" ? (
			!Record.isPlain(styles) ? Fail(LuxError.styleSetWrongType({
				"tag":   tag,
				"type":  typeOf(styles),
				"value": styles,
			})) :
			Record.isEmpty(styles) ? Ok(undefined) :
			styleObjectToString({ "styles": styles, "tag": tag })
		) :
		Fail(LuxError.styleSetWrongType({
			"tag":   tag,
			"type":  typeOf(styles),
			"value": unreachable(styles),
		}))
	);
}


function cleanseDirectives<P extends Props>(
	props: LuxDirectivesAnd<P>,
): LuxPureProps<P> {
	const {
		[$annotation]: annotation,
		[$classList]:  classList,
		[$styleSet]:   styleSet,
		...rest
	} = props;
	return rest;
}


function isolateDirectives(
	directives: LuxDirectivesLike,
): Required<LuxDirectives> {
	return {
		[$annotation]: directives?.[$annotation],
		[$classList]:  directives?.[$classList],
		[$styleSet]:   directives?.[$styleSet],
	};
}


async function unpackDirectives({
	directives,
	tag,
}: {
	"directives": LuxDirectivesLike;
	"tag":        string;
}): Promise<LuxUnpackedDirectives> {
	const rawAnnotation = directives?.[$annotation];
	const rawClasses    = directives?.[$classList];
	const rawStyles     = directives?.[$styleSet];
	const annotation    = await parseAnnotation(rawAnnotation);
	const classes       = await classesFrom({
		"tag":    tag,
		"source": [
			annotation.classes,
			await classesFrom({
				"tag":    tag,
				"source": rawClasses,
			}),
		],
	});
	return {
		"id":       annotation.id,
		"classes":  classes,
		"metadata": annotation.metadata,
		"styles":   rawStyles,
	};
}


async function resolveName({
	name,
	parentChain,
	tag,
}: {
	"name":        string;
	"parentChain": LuxParentChain;
	"tag":         string;
}): Promise<string> {
	const replacementsList = (
		await Iterable.promiseReduce<string, List.List<[string, string]>>(
			name.matchAll(LuxRegex.directivesSlot("g")).map(it => it[0]),
			(state, match) => {
				const index           = match.length - 1;
				const isStarMatch     = match[0] === "*";
				const usedParentChain = (
					isStarMatch ?
					parentChain :
					parentChain.filter(it => it.type === "virtual")
				);
				const parentNode = usedParentChain[index];
				return (
					parentNode == null ? Fail(LuxError.notEnoughParents({
						"length":         usedParentChain.length,
						"name":           name,
						"parentNames":    usedParentChain.map(getTag),
						"requiredLength": index + 1,
						"tag":            tag,
					})) : Ok(List.cons(
						[match, Text.kebabCase(getTag(parentNode))],
						state,
					))
				);
			},
			Ok(List.empty()),
		)
	);
	const replacements = new Map(List.toArray(replacementsList));
	const resolvedName = name.replaceAll(
		LuxRegex.directivesSlot("g"),
		match => (
			replacements.get(match) ??
			panic(LuxParadox.impossibleResolvandName())
		),
	);
	return (
		AnnotationBannedCharacters.some(sigil => (
			resolvedName.includes(sigil)
		)) ?
		Fail(LuxError.invalidResolvedName({
			"name":         name,
			"parentNames":  parentChain.map(getTag),
			"replacements": replacements,
			"resolvedName": resolvedName,
			"tag":          tag,
		})) :
		resolvedName
	);
}


async function resolveDirectives({
	props,
	metadata,
	directives,
	parentChain,
	tag,
}: {
	"props":       Nullish<Props>;
	"metadata":    LuxNodeMetadata;
	"directives":  LuxDirectivesLike;
	"parentChain": LuxParentChain;
	"tag":         string;
}): Promise<{
	"props":    Props & Record<string, NonNullable<unknown>>;
	"metadata": LuxNodeMetadata;
}> {
	const p = props;
	const propsId    = p != null && "id"    in p ? p["id"]    : undefined;
	const propsClass = p != null && "class" in p ? p["class"] : undefined;
	const propsStyle = p != null && "style" in p ? p["style"] : undefined;
	const {
		"id":       directivesId,
		"classes":  directivesClasses,
		"metadata": directivesMetadata,
		"styles":   directivesStyles,
	} = await unpackDirectives({
		"directives": directives,
		"tag":        tag,
	});
	const resolvedId = (
		propsId      != null ? propsId :
		directivesId == null ? undefined :
		await resolveName({
			"name":        directivesId,
			"parentChain": parentChain,
			"tag":         tag,
		})
	);
	const resolvedClasses = (
		propsClass != null ? propsClass :
		classesToString(await Promise.all(
			directivesClasses.map(it => resolveName({
				"name":        it,
				"parentChain": parentChain,
				"tag":         tag,
			}))
		))
	);
	const resolvedStyles = (
		propsStyle       != null ? propsStyle :
		directivesStyles == null ? undefined :
		await stylesToString({
			"styles": directivesStyles,
			"tag":    tag,
		})
	);
	return {
		"metadata": {
			...metadata,
			...directivesMetadata,
		},
		"props": {
			...props,
			// avoid adding undefined to the props
			...(resolvedId      != null && { "id":    resolvedId }),
			...(resolvedClasses != null && { "class": resolvedClasses }),
			...(resolvedStyles  != null && { "style": resolvedStyles }),
		},
	};
}



/*╶───────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                   │
│        %%%%%   %%  %%   %%%%%%   %%       %%%%%    %%%%%    %%%%%%   %%  %%       │
│       %%       %%  %%     %%     %%       %%  %%   %%  %%   %%       %%% %%       │
│       %%       %%%%%%     %%     %%       %%  %%   %%%%%    %%%%%    %%%%%%       │
│       %%       %%  %%     %%     %%       %%  %%   %%  %%   %%       %% %%%       │
│        %%%%%   %%  %%   %%%%%%   %%%%%%   %%%%%    %%  %%   %%%%%%   %%  %%       │
│                                                                                   │
\*╶───────────────────────────────────────────────────────────────────────────────╴*/



const $children = "$$";

type LuxChildrenKey = typeof $children;

type LuxChildrenOfShape<
	C extends LuxRenderable = LuxRenderable,
> = undefined | C | Array<LuxChildrenOfShape<C>>

type LuxAsyncChildrenOfShape<
	C extends LuxRenderable = LuxRenderable,
> = (
	| undefined
	| Promise<undefined>
	| C
	| Promise<C>
	| Array<LuxAsyncChildrenOfShape<C>>
	| Promise<Array<LuxAsyncChildrenOfShape<C>>>
);

type LuxChildren = LuxChildrenOfShape<LuxRenderable>;

type LuxChildrenPropOfShape<
	C extends LuxRenderable = LuxRenderable,
> = {
	[$children]: LuxAsyncChildrenOfShape<C>;
};

type LuxChildrenProp = LuxChildrenPropOfShape<LuxRenderable>;

type LuxMaybeChildrenProp = Partial<LuxChildrenProp>;

type LuxChildrenAddedTo<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = P & Partial<LuxChildrenPropOfShape<C>>;

type LuxChildrenRemovedFrom<
	P extends Props = Props,
> = Omit<P, LuxChildrenKey>;


export function childIsEmpty(it: LuxRenderable): boolean {
	return it == null || typeof it === "boolean" || it === "";
}


export function childIsDempty(it: LuxRenderable): boolean {
	return !childIsEmpty(it);
}


export function childIsPrimitive(it: LuxRenderable): boolean {
	return (
		childIsEmpty(it) ||
		typeof it === "string" ||
		typeof it === "number" ||
		typeof it === "bigint" ||
		(typeof it === "object" && it?.type === "html")
	);
}


export function childIsNotPrimitive(it: LuxRenderable): boolean {
	return !childIsPrimitive(it);
}


export function childrenToArray<C extends LuxRenderable>(
	children: LuxChildrenOfShape<C>,
): C[] {
	return (
		Array.isArray(children) ? children.flatMap(childrenToArray) :
		children != null        ? [children] :
		[]
	);
}


export function demptyChildrenToArray<C extends LuxRenderable>(
	children: LuxChildrenOfShape<C>,
): C[] {
	return childrenToArray(children).filter(childIsDempty);
}


export async function childrenToAwaitedArray<C extends LuxRenderable>(
	children: LuxAsyncChildrenOfShape<C>,
): Promise<C[]> {
	const awaited = await children;
	return (
		Array.isArray(awaited) ?
		(await Promise.all(awaited.map(childrenToAwaitedArray))).flat() :
		awaited != null ?
		[awaited] :
		[]
	);
}


export async function demptyChildrenToAwaitedArray<C extends LuxRenderable>(
	children: LuxAsyncChildrenOfShape<C>,
): Promise<C[]> {
	return (await childrenToAwaitedArray(children)).filter(childIsDempty);
}



/*╶─────────────────────────────────────────────────────────────╴*\
│                                                                 │
│       %%  %%   %%%%%%   %%%%%    %%  %%   %%%%%%   %%           │
│       %% %%    %%       %%  %%   %%% %%   %%       %%           │
│       %%%%     %%%%%    %%%%%    %%%%%%   %%%%%    %%           │
│       %% %%    %%       %%  %%   %% %%%   %%       %%           │
│       %%  %%   %%%%%%   %%  %%   %%  %%   %%%%%%   %%%%%%       │
│                                                                 │
\*╶─────────────────────────────────────────────────────────────╴*/



type LuxComponentKernelInterface<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = {
	__id:       symbol;
	name:       string;
	props:      LuxPureProps<P>;
	directives: LuxDirectivesLike;
	children:   C[];
};

type LuxComponentKernelIntrinsicInterface<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxComponentKernelInterface<PropsOf<T, P>, C>;

export type LuxForwardPipeIn<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = [
	LuxComponentKernelIntrinsicInterface<T, P, C>["props"],
	LuxComponentKernelIntrinsicInterface<T, P, C>["directives"],
	LuxComponentKernelIntrinsicInterface<T, P, C>["children"],
];

export type LuxForwardPipeOut<
	T extends TagName       = TagName,
	C extends LuxRenderable = LuxRenderable,
> = LuxForwardPipeIn<T, {}, C>;

export type LuxForwardPipe<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = FunctionOf<LuxForwardPipeIn<T, P, C>, LuxForwardPipeOut<T, C>>;


export function forward<
	T extends TagName,
	P extends Props,
	C extends LuxRenderable,
>(
	lux: Pick<
		LuxComponentKernelIntrinsicInterface<T, P, C>,
		"props" | "directives" | "children"
	>,
	f?: Nullish<LuxForwardPipe<T, P, C>>,
): Tail<LuxFactoryAtomicInputs<T, C>> {
	const preforwarded = [lux.props, lux.directives, lux.children] as const;
	const forwarded = f?.(...preforwarded) ?? preforwarded;
	const [newProps, newDirectives, newChildren] = forwarded;
	return [{ ...newDirectives, ...newProps }, newChildren];
}


class LuxComponentKernel<
	P extends Props,
	C extends LuxRenderable,
> implements LuxComponentKernelInterface<P, C> {
	readonly __id:       symbol;
	readonly name:       string;
	readonly props:      LuxPureProps<P>;
	readonly directives: LuxDirectivesLike;
	readonly children:   C[];

	constructor({
		__id,
		name,
		props,
		directives,
		children,
	}: LuxComponentKernelInterface<P, C>) {
		this.__id       = __id;
		this.name       = name;
		this.props      = props;
		this.directives = directives;
		this.children   = children;
	}
}



/*╶──────────────────────────────────────────────────────────────────────╴*\
│                                                                          │
│        %%%%%    %%%%    %%  %%   %%%%%%   %%%%%%   %%  %%   %%%%%%       │
│       %%       %%  %%   %%% %%     %%     %%        %%%%      %%         │
│       %%       %%  %%   %%%%%%     %%     %%%%%      %%       %%         │
│       %%       %%  %%   %% %%%     %%     %%        %%%%      %%         │
│        %%%%%    %%%%    %%  %%     %%     %%%%%%   %%  %%     %%         │
│                                                                          │
\*╶──────────────────────────────────────────────────────────────────────╴*/



type ContextValue = unknown;

type LuxContextAction = (id: symbol) => void;

type LuxContextAccessor<V extends ContextValue> = (
	lux: Pick<LuxComponentKernelInterface, "__id">,
) => Promise<V>;

type LuxActiveContextInterface = {
	push: LuxContextAction;
	pop:  LuxContextAction;
};

type LuxContextProp<V extends ContextValue> = {
	"value": V;
};


export function createContext<V extends ContextValue>(name?: string): {
	"use":   LuxContextAccessor<V>;
	"layer": LuxComponent<LuxContextProp<V>>;
} {
	const context = new LuxContext<V>(name);
	return {
		"use":   lux => context.peek(lux.__id),
		"layer": ({ value }, lux) => {
			const loadedContext = context.load(value);
			return $($context(loadedContext), lux.directives, lux.children);
		},
	};
}


class LuxContext<V extends ContextValue> {
	#name:   string;
	#values: WeakMap<symbol, List.List<V>> = new WeakMap();

	constructor(name?: Nullish<string>) {
		this.#name = name ?? "(anonymous)";
	}


	#getStack(id: symbol): List.List<V> {
		return this.#values.getOrInsertComputed(id, List.empty);
	}


	#setStack(id: symbol, stack: List.List<V>): void {
		this.#values.set(id, stack);
	}


	load(value: V): LuxActiveContextInterface {
		const that = this;
		return new class implements LuxActiveContextInterface {
			push(id: symbol): void {
				that.#setStack(id, List.cons(value, that.#getStack(id)));
			}

			pop(id: symbol): void {
				const stack = that.#getStack(id);
				if (stack.length === 0) {
					panic(LuxParadox.asymmetricContexts());
				} else {
					const [, stackTail] = stack;
					that.#setStack(id, stackTail);
				}
			}
		};
	}


	peek(id: symbol): Promise<V> {
		const stack = this.#getStack(id);
		if (stack.length === 0) {
			return Fail(LuxError.contextNotProvided({
				"contextName": this.#name,
			}));
		} else {
			const [head, ] = stack;
			return Ok(head);
		}
	}
}



/*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                                     │
│       %%%%%    %%%%%%    %%%%%    %%%%    %%%%%     %%%%    %%%%%     %%%%%   %%%%%%   %%%%%        │
│       %%  %%     %%     %%       %%  %%   %%  %%   %%  %%   %%  %%   %%       %%       %%  %%       │
│       %%%%%      %%     %%       %%  %%   %%%%%    %%%%%%   %%%%%     %%%%    %%%%%    %%%%%        │
│       %%         %%     %%       %%  %%   %%       %%  %%   %%  %%       %%   %%       %%  %%       │
│       %%       %%%%%%    %%%%%    %%%%    %%       %%  %%   %%  %%   %%%%%    %%%%%%   %%  %%       │
│                                                                                                     │
\*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*/



type LuxPicoparserComponentRecord = Record<
	string,
	LuxComponent<Record<string, string>, LuxRenderable>
>;


async function picoparse(input: string): Promise<XmlDocument> {
	// this function is async despite never awaiting because it ‘absorbs’
	// errors thrown by parseXml into failed promises.
	// ifwhen we have our own picoparser it won't look as weird
	return parseXml(input, { "ignoreUndefinedEntities": true });
}


function convertToLux({
	components,
	input,
	nodes,
}: {
	"components": LuxPicoparserComponentRecord;
	"input":      string;
	"nodes":      XmlNode[];
}): Promise<LuxRenderable[]> {
	return Promise.all(nodes.map(async token => {
		if (token instanceof XmlElement) {
			const tag = components[token.name];
			if (tag === undefined) {
				return Fail(LuxError.picoparserDidntFindTag({
					"componentSet": new Set(Object.keys(components)),
					"tag":          token.name,
				}));
			} else {
				const props    = token.attributes;
				const children = await convertToLux({
					"components": components,
					"input":      input,
					"nodes":      token.children,
				});
				return $(tag, props, children);
			}
		} else if (token instanceof XmlText) {
			return token.text;
		} else {
			return Fail(LuxError.picoparserEncounteredWrongNode({
				"nodeType": token.type,
				"snippet":  input,
			}));
		}
	}));
}


async function picoparseAndConvert({
	input,
	components,
}: {
	"input":      string;
	"components": LuxPicoparserComponentRecord;
}): Promise<LuxRenderable[]> {
	const document = await picoparse(input);
	const nodes    = await convertToLux({
		"components": components,
		"input":      input,
		"nodes":      document.children,
	});
	return nodes;
}


export function picoparserFrom(
	components: LuxPicoparserComponentRecord,
): (input: string) => Promise<LuxRenderable[]> {
	return function(input) {
		return picoparseAndConvert({
			"input":      input,
			"components": components,
		});
	};
}



/*╶────────────────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                            │
│       %%%%%%   %%%%%     %%%%    %%  %%   %%%%%%   %%%%%     %%%%%   %%%%%%   %%%%%        │
│         %%     %%  %%   %%  %%   %%  %%   %%       %%  %%   %%       %%       %%  %%       │
│         %%     %%%%%    %%%%%%   %%  %%   %%%%%    %%%%%     %%%%    %%%%%    %%%%%        │
│         %%     %%  %%   %%  %%    %%%%    %%       %%  %%       %%   %%       %%  %%       │
│         %%     %%  %%   %%  %%     %%     %%%%%%   %%  %%   %%%%%    %%%%%%   %%  %%       │
│                                                                                            │
\*╶────────────────────────────────────────────────────────────────────────────────────────╴*/



type Action<T> = FunctionOf<[T], void | Promise<void>>;

type LuxParentList  = List.List<LuxNodeInterface>;
type LuxParentChain = LuxNodeInterface[];

export type LuxTraverserCallbackFrame = (
	| {
		"at":    "text";
		"when"?: never;
		"it":    string;
	}
	| {
		"at":    "html";
		"when"?: never;
		"it":    LuxNodeInterface<"html">;
	}
	| {
		"at":    "doctype";
		"when"?: never;
		"it":    LuxNodeInterface<"doctype">;
	}
	| {
		"at":    "comment";
		"when"?: never;
		"it":    LuxNodeInterface<"comment">;
	}
	| {
		"at":    "fragment";
		"when":  "before" | "amidst" | "after";
		"it":    LuxNodeInterface<"fragment">;
	}
	| {
		"at":    "context";
		"when":  "before" | "amidst" | "after";
		"it":    LuxNodeInterface<"context">;
	}
	| {
		"at":    "atomic";
		"when":  "before" | "amidst" | "after";
		"it":    LuxNodeInterface<"atomic">;
	}
	| {
		"at":    "virtual";
		"when":  "before" | "after";
		"it":    LuxNodeInterface<"virtual">;
	}
	| {
		"at":    "start" | "end";
		"when"?: never;
		"it"?:   never;
	}
);

export type LuxTraverserCallback = Action<LuxTraverserCallbackFrame>;

type It = Omit<LuxTraverserCallbackFrame, "it">;

const AtText    = { "at": "text" }    as const satisfies It;
const AtStart   = { "at": "start" }   as const satisfies It;
const AtEnd     = { "at": "end" }     as const satisfies It;
const AtRawHtml = { "at": "html" }    as const satisfies It;
const AtDoctype = { "at": "doctype" } as const satisfies It;
const AtComment = { "at": "comment" } as const satisfies It;

const BeforeFragment = {
	"at":   "fragment",
	"when": "before",
} as const satisfies It;

const AmidstFragment = {
	"at":   "fragment",
	"when": "amidst",
} as const satisfies It;

const AfterFragment = {
	"at":   "fragment",
	"when": "after",
} as const satisfies It;

const BeforeContext = {
	"at":   "context",
	"when": "before",
} as const satisfies It;

const AmidstContext = {
	"at":   "context",
	"when": "amidst",
} as const satisfies It;

const AfterContext = {
	"at":   "context",
	"when": "after",
} as const satisfies It;

const BeforeAtomic = {
	"at":   "atomic",
	"when": "before",
} as const satisfies It;

const AmidstAtomic = {
	"at":   "atomic",
	"when": "amidst",
} as const satisfies It;

const AfterAtomic = {
	"at":   "atomic",
	"when": "after",
} as const satisfies It;

const BeforeVirtual = {
	"at":   "virtual",
	"when": "before",
} as const satisfies It;

const AfterVirtual = {
	"at":   "virtual",
	"when": "after",
} as const satisfies It;


export abstract class LuxTraverser<T> {
	readonly #id: symbol        = Symbol();
	#parentList:  LuxParentList = List.empty();
	state:        T;

	constructor(initialState: T) {
		this.state = initialState;
	}


	protected get currentNode(): LuxNodeInterface | undefined {
		return this.#parentList[0];
	}


	protected get parentChain(): LuxParentChain {
		return LuxTraverser.#cachedFlatten(this.#parentList);
	}


	#setParentChainToPush(node: LuxNodeInterface): void {
		if (getTag(node) !== "") {
			this.#parentList = List.cons(node, this.#parentList);
		}
	}


	#setParentChainToPop(node: LuxNodeInterface): void {
		if (getTag(node) !== "") {
			const [parentListHead, parentListTail] = this.#parentList;
			if (parentListHead !== node || parentListTail == null) {
				panic(LuxParadox.asymmetricParentChain());
			} else {
				this.#parentList = parentListTail;
			}
		}
	}


	#doContextPush(node: LuxNodeInterface<"context">): void {
		node.inner.context.push(this.#id);
	}


	#doContextPop(node: LuxNodeInterface<"context">): void {
		node.inner.context.pop(this.#id);
	}


	async #asyncDoRunCallback(
		frame: LuxTraverserCallbackFrame,
	): Promise<void> {
		// this.run(frame) updates the internal state.
		// to signal an error during traversal, .run() can either throw
		// or return a failed promise.
		await this.run(frame);
	}


	async #asyncDoRunCallbackOnChildren(frame: Extract<
		LuxTraverserCallbackFrame,
		{ "at": "fragment" | "context" | "atomic" }
	>): Promise<void> {
		const children = getChildren(frame.it);
		if (children != null) {
			const demptyChildren = children.filter(childIsDempty);
			for (const [index, entry] of demptyChildren.entries()) {
				if (index > 0) {
					await this.#asyncDoRunCallback(frame);
				}
				await this.#asyncDoNode(entry);
			}
		}
	}


	async #asyncDoText(text: string | number | bigint): Promise<void> {
		await this.#asyncDoRunCallback({ ...AtText, "it": String(text) });
	}


	async #asyncDoRawHtml(it: LuxNodeInterface<"html">): Promise<void> {
		await this.#asyncDoRunCallback({ ...AtRawHtml, it });
	}


	async #asyncDoDoctype(it: LuxNodeInterface<"doctype">): Promise<void> {
		await this.#asyncDoRunCallback({ ...AtDoctype, it });
	}


	async #asyncDoComment(it: LuxNodeInterface<"comment">): Promise<void> {
		await this.#asyncDoRunCallback({ ...AtComment, it });
	}


	async #asyncDoFragment(it: LuxNodeInterface<"fragment">): Promise<void> {
		await this.#asyncDoRunCallback({ ...BeforeFragment, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstFragment, it });
		await this.#asyncDoRunCallback({ ...AfterFragment, it });
	}


	async #asyncDoContext(it: LuxNodeInterface<"context">): Promise<void> {
		this.#doContextPush(it);
		await this.#asyncDoRunCallback({ ...BeforeContext, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstContext, it });
		await this.#asyncDoRunCallback({ ...AfterContext, it });
		this.#doContextPop(it);
	}


	async #asyncDoAtomic(it: LuxNodeInterface<"atomic">): Promise<void> {
		this.#setParentChainToPush(it);
		await this.#asyncDoRunCallback({ ...BeforeAtomic, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstAtomic, it });
		await this.#asyncDoRunCallback({ ...AfterAtomic, it });
		this.#setParentChainToPop(it);
	}


	async #asyncDoVirtual(it: LuxNodeInterface<"virtual">): Promise<void> {
		this.#setParentChainToPush(it);
		await this.#asyncDoRunCallback({ ...BeforeVirtual, it });
		await this.#asyncDoNode(await run(this.#id, it));
		await this.#asyncDoRunCallback({ ...AfterVirtual, it });
		this.#setParentChainToPop(it);
	}


	async #asyncDoNode(it: LuxRenderable): Promise<void> {
		switch (true) {
			case it == null:              break;
			case typeof it === "boolean": break;
			case typeof it === "string":  await this.#asyncDoText(it); break;
			case typeof it === "number":  await this.#asyncDoText(it); break;
			case typeof it === "bigint":  await this.#asyncDoText(it); break;
			case typeof it === "object":  {
				switch (it.type) {
					case "virtual":  await this.#asyncDoVirtual(it);  break;
					case "atomic":   await this.#asyncDoAtomic(it);   break;
					case "fragment": await this.#asyncDoFragment(it); break;
					case "context":  await this.#asyncDoContext(it);  break;
					case "comment":  await this.#asyncDoComment(it);  break;
					case "doctype":  await this.#asyncDoDoctype(it);  break;
					case "html":     await this.#asyncDoRawHtml(it);  break;
					default: {
						unreachable(it);
						return Fail(LuxError.traversedChildWrongType({
							"child": it,
							"type":  typeOf(it),
						}));
					}
				}
			} break;
			case typeof it === "function": {
				return Fail(LuxError.functionOutsideVirtualChildren({
					"fn": it,
				}));
			}
			default: {
				unreachable(it);
				return Fail(LuxError.traversedChildWrongType({
					"child": it,
					"type":  typeOf(it),
				}));
			}
		}
	}


	async traverse(children: LuxAsyncChildrenOfShape): Promise<void> {
		await this.#asyncDoRunCallback(AtStart);
		for (const node of await childrenToAwaitedArray(children)) {
			await this.#asyncDoNode(node);
		}
		await this.#asyncDoRunCallback(AtEnd);
		if (this.#parentList.length !== 0) {
			panic(LuxParadox.asymmetricParentChain());
		}
	}


	protected abstract readonly run: LuxTraverserCallback;


	static readonly #cachedFlatten: (
		parentList: LuxParentList,
	) => LuxParentChain = cached(List.toArray);
}



/*╶───────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                   │
│        %%%%%   %%%%%%   %%%%%%   %%%%%%   %%%%%%   %%  %%    %%%%%    %%%%%       │
│       %%       %%         %%       %%       %%     %%% %%   %%       %%           │
│        %%%%    %%%%%      %%       %%       %%     %%%%%%   %% %%%    %%%%        │
│           %%   %%         %%       %%       %%     %% %%%   %%  %%       %%       │
│       %%%%%    %%%%%%     %%       %%     %%%%%%   %%  %%    %%%%%   %%%%%        │
│                                                                                   │
\*╶───────────────────────────────────────────────────────────────────────────────╴*/



const DocumentTypes = [
	"html",
	"xml",
] as const;

const TrailingSlashModes = [
	"compact",
	"comfortable",
	"spacious",
] as const;

type LuxDocumentType      = (typeof DocumentTypes)[number];
type LuxTrailingSlashMode = (typeof TrailingSlashModes)[number];

type LuxContextSwitchElements = Record<string, LuxDocumentType>;
type LuxHtmlEscapes           = Record<string, string>;
type LuxHtmlVoidElements      = Record<string, true>;

export type LuxSettingsInterface = {
	additionalEscapes:     LuxHtmlEscapes;
	allCapsDoctype:        boolean;
	allowNonHtmlDoctype:   boolean;
	contextSwitchElements: LuxContextSwitchElements;
	documentType:          LuxDocumentType;
	finalNewline:          boolean;
	htmlVoidElements:      LuxHtmlVoidElements;
	htmlVoidTrailingSlash: boolean;
	indentationString:     string;
	indentHtmlTag:         boolean;
	newlineString:         string;
	trailingSlash:         LuxTrailingSlashMode;
	xmlEmptyElementsVoid:  boolean;
};

const DefaultVoidElements = {
	"br":    true,
	"hr":    true,
	"img":   true,
	"input": true,
	"link":  true,
	"meta":  true,
} as const satisfies LuxHtmlVoidElements;

const DefaultContextSwitchElements = {
	"math": "xml",
	"svg":  "xml",
} as const satisfies LuxContextSwitchElements;

const DefaultSettings: LuxSettingsInterface = {
	additionalEscapes:     {},
	allCapsDoctype:        true,
	allowNonHtmlDoctype:   false,
	contextSwitchElements: DefaultContextSwitchElements,
	documentType:          "html",
	finalNewline:          true,
	htmlVoidElements:      DefaultVoidElements,
	htmlVoidTrailingSlash: true,
	indentationString:     "\t",
	indentHtmlTag:         true,
	newlineString:         "\n",
	trailingSlash:         "comfortable",
	xmlEmptyElementsVoid:  true,
} as const;


function validateCharacterReference(pair: unknown): boolean {
	if (!Array.isArray(pair)) {
		return false;
	} else {
		const [escapand, escape]: unknown[] = pair;
		if (
			typeof escapand !== "string" ||
			typeof escape !== "string"
		) {
			return false;
		} else if ([...escapand].length !== 1) {
			return false;
		} else {
			const match  = LuxRegex.characterReference().exec(escape);
			const groups = match?.["groups"];
			return (
				match == null ?
				false :
				groups?.["decimal"] != null ?
				escapand.codePointAt(0) === parseInt(groups["decimal"], 10) :
				groups?.["hex"] != null ?
				escapand.codePointAt(0) === parseInt(groups["hex"], 16) :
				true
			);
		}
	}
}


class LuxSettings implements LuxSettingsInterface {
	readonly additionalEscapes:     LuxHtmlEscapes;
	readonly allCapsDoctype:        boolean;
	readonly allowNonHtmlDoctype:   boolean;
	readonly contextSwitchElements: Record<string, LuxDocumentType>;
	readonly documentType:          LuxDocumentType;
	readonly finalNewline:          boolean;
	readonly htmlVoidElements:      LuxHtmlVoidElements;
	readonly htmlVoidTrailingSlash: boolean;
	readonly indentationString:     string;
	readonly indentHtmlTag:         boolean;
	readonly newlineString:         string;
	readonly trailingSlash:         LuxTrailingSlashMode;
	readonly xmlEmptyElementsVoid:  boolean;

	constructor(settings?: Partial<LuxSettingsInterface> | undefined) {
		const that = LuxSettings.init(settings);
		this.additionalEscapes     = that.additionalEscapes;
		this.allCapsDoctype        = that.allCapsDoctype;
		this.allowNonHtmlDoctype   = that.allowNonHtmlDoctype;
		this.contextSwitchElements = that.contextSwitchElements;
		this.documentType          = that.documentType;
		this.finalNewline          = that.finalNewline;
		this.htmlVoidElements      = that.htmlVoidElements;
		this.htmlVoidTrailingSlash = that.htmlVoidTrailingSlash;
		this.indentationString     = that.indentationString;
		this.indentHtmlTag         = that.indentHtmlTag;
		this.newlineString         = that.newlineString;
		this.trailingSlash         = that.trailingSlash;
		this.xmlEmptyElementsVoid  = that.xmlEmptyElementsVoid;
	}
}


namespace LuxSettings {
	export const schema: Schema.Validator = (
		Schema.shape({
			"allCapsDoctype":        Schema.boolean,
			"allowNonHtmlDoctype":   Schema.boolean,
			"documentType":          Schema.oneOf(DocumentTypes),
			"finalNewline":          Schema.boolean,
			"htmlVoidTrailingSlash": Schema.boolean,
			"indentationString":     Schema.match(/^[ \t]*$/),
			"indentHtmlTag":         Schema.boolean,
			"newlineString":         Schema.match(/^[\r\n]*$/),
			"trailingSlash":         Schema.oneOf(TrailingSlashModes),
			"xmlEmptyElementsVoid":  Schema.boolean,
			"additionalEscapes":     (
				Schema.objectOfPairs(
					Schema.custom(
						"<correct [character, escape] pair>",
						validateCharacterReference,
					),
				)
			),
			"contextSwitchElements": (
				Schema.objectOfPairs(
					Schema.tuple([
						Schema.match(LuxRegex.tagName()),
						Schema.oneOf(DocumentTypes),
					]),
				)
			),
			"htmlVoidElements": (
				Schema.objectOfPairs(
					Schema.tuple([
						Schema.match(LuxRegex.tagName()),
						Schema.exactly(true),
					]),
				)
			),
		} as const satisfies AllKeysOf<LuxSettingsInterface>)
	);


	export function init(
		settings: Partial<LuxSettingsInterface> | undefined,
	): LuxSettingsInterface {
		return (
			settings == null ?
			DefaultSettings :
			Record.deepMerge(settings, DefaultSettings)
		);
	}


	export function validateThem(
		settings: LuxSettingsInterface,
	): Promise<void> {
		const maybeWrongSetting = Schema.validate(
			LuxSettings.schema,
			settings,
		);
		if (maybeWrongSetting == null) {
			return Ok(undefined);
		} else {
			const { expected, path, value } = maybeWrongSetting;
			return Fail(LuxError.settingsWrongType({
				"expectedType": expected,
				"path":         path,
				"settings":     settings,
				"type":         typeOf(value),
				"value":        value,
			}));
		}
	}
}



/*╶───────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                   │
│       %%%%%    %%%%%%   %%  %%   %%%%%    %%%%%%   %%%%%    %%%%%%   %%%%%        │
│       %%  %%   %%       %%% %%   %%  %%   %%       %%  %%   %%       %%  %%       │
│       %%%%%    %%%%%    %%%%%%   %%  %%   %%%%%    %%%%%    %%%%%    %%%%%        │
│       %%  %%   %%       %% %%%   %%  %%   %%       %%  %%   %%       %%  %%       │
│       %%  %%   %%%%%%   %%  %%   %%%%%    %%%%%%   %%  %%   %%%%%%   %%  %%       │
│                                                                                   │
\*╶───────────────────────────────────────────────────────────────────────────────╴*/



type LuxNodeLayout = (
	| "block"
	| "inline"
	| "inlineBlock"
	| "fragment"
	| "stacked"
);

type LuxPrimitiveProp = (
	| { "type": "omit" }
	| { "type": "boolean" }
	| { "type": "string", "value": string }
);

type LuxNodeMetadata = {
	"layout":     LuxNodeLayout;
	"attributes": "compact" | "spacious";
	"left":       boolean;
	"right":      boolean;
	"newline":    boolean;
	"void":       boolean;
};

type LuxResolvedNodeData = {
	"props":    Nullish<object>;
	"metadata": LuxNodeMetadata;
};

type LuxRendererPageRecord       = Record<string, LuxComponent<{}, undefined>>;
type LuxRendererCookedPageRecord = Record<string, string>;

const WhenToIndentChildren = {
	"block":       true,
	"inline":      false,
	"inlineBlock": true,
	"fragment":    false,
	"stacked":     false,
} as const satisfies AllKeysFrom<LuxNodeLayout, boolean>;

const WhenToNewlineAroundChildren = {
	"block":       true,
	"inline":      false,
	"inlineBlock": true,
	"fragment":    false,
	"stacked":     true,
} as const satisfies AllKeysFrom<LuxNodeLayout, boolean>;

const WhenToNewlineBetweenChildren = {
	"block":       true,
	"inline":      false,
	"inlineBlock": false,
	"fragment":    true,
	"stacked":     true,
} as const satisfies AllKeysFrom<LuxNodeLayout, boolean>;

const DefaultMetadata = {
	"attributes": "compact",
	"left":       false,
	"right":      false,
	"newline":    false,
	"void":       false,
} as const satisfies Omit<LuxNodeMetadata, "layout">;

const AlwaysEscapeInProps = {
	'"': "&quot;",
} as const satisfies LuxHtmlEscapes;

const AlwaysEscapeInText = {
	"<": "&lt;",
} as const satisfies LuxHtmlEscapes;


function checkPropName({
	name,
	tag,
}: {
	"name": string;
	"tag":  string;
}): Promise<string> {
	return (
		LuxRegex.attributeName().test(name) ?
		Ok(name) :
		Fail(LuxError.malformedPropName({ "name": name, "tag": tag }))
	);
}


function getPropType({
	name,
	tag,
	value,
}: {
	"name":  string;
	"tag":   string;
	"value": unknown;
}): Promise<LuxPrimitiveProp> {
	return (
		value == null             ||
		value === false            ? Ok({ "type": "omit" }) :
		value === true             ? Ok({ "type": "boolean" }) :
		typeof value === "string" ||
		typeof value === "number" ||
		typeof value === "bigint"  ? Ok({
			"type":  "string",
			"value": String(value),
		}) :
		Fail(LuxError.primitivePropWrongType({
			"name":  name,
			"tag":   tag,
			"type":  typeOf(value),
			"value": value,
		}))
	);
}


function hasCharacterReferenceAtOffset(offset: number, string: string) {
	if (string[offset] !== "&") {
		return false;
	} else {
		const nextSemicolonIndex = string.indexOf(";", offset);
		if (nextSemicolonIndex < 0) {
			return false;
		} else {
			const maybeCharacterReference = string.slice(
				offset,
				nextSemicolonIndex + 1,
			);
			return LuxRegex.characterReference().test(maybeCharacterReference);
		}
	}
}


function escapeLooseAmpersands(string: string): string {
	return string.replaceAll(
		"&",
		(_, offset: unknown) => (
			typeof offset !== "number" ||
			hasCharacterReferenceAtOffset(offset, string) ?
			"&" :
			"&amp;"
		),
	);
}


function escapeHtml(string: string, replacements: LuxHtmlEscapes): string {
	return Text.replaceBy(escapeLooseAmpersands(string), replacements);
}


function indentationStringAtDepth({
	indentation,
	settings,
}: {
	"indentation": number;
	"settings":    LuxSettingsInterface;
}): string {
	return (
		settings.newlineString +
		settings.indentationString.repeat(indentation)
	);
}


async function drawFullProp({
	escapes,
	name,
	tag,
	value,
}: {
	"escapes"?: Nullish<LuxHtmlEscapes>;
	"name":     string;
	"tag":      string;
	"value":    string;
}): Promise<string> {
	const left = await checkPropName({ "name": name, "tag": tag });
	const right = escapeHtml(value, escapes ?? AlwaysEscapeInProps);
	return `${left}="${right}"`;
}


async function drawProp({
	escapes,
	name,
	tag,
	value,
}: {
	"escapes"?: Nullish<LuxHtmlEscapes>;
	"name":     string;
	"tag":      string;
	"value":    unknown;
}): Promise<Nullish<string>> {
	if (name === $children) {
		return undefined;
	} else {
		const prop = await getPropType({
			"name":  name,
			"tag":   tag,
			"value": value,
		});
		return (
			name === "id"    ||
			name === "class" ||
			name === "style"  ? (
				prop["type"]  !== "string" ||
				prop["value"] === ""        ?
				undefined :
				drawFullProp({
					"escapes": escapes,
					"name":    name,
					"tag":     tag,
					"value":   prop["value"],
				})
			) :
			prop["type"] === "omit"    ? undefined :
			prop["type"] === "boolean" ? checkPropName({
				"name": name,
				"tag":  tag,
			}) :
			drawFullProp({
				"escapes": escapes,
				"name":    name,
				"tag":     tag,
				"value":   prop["value"],
			})
		);
	}
}


function sortProps(props: Props): [string, unknown][] {
	const propsList: [string, unknown][] = Object.entries(props);
	return propsList.toSorted(
		Compare.by(
			([key, ]) => key,
			Compare.using(
				Compare.putFirst("id"),
				Compare.putFirst("class"),
				Compare.putFirst("name"),
				Compare.putFirst("content"),
				Compare.putLastIf(it => it.startsWith("data-")),
				Compare.putLastIf(it => it.startsWith("aria-")),
				Compare.compare,
			),
		),
	);
}


async function drawProps({
	tag,
	props,
	escapes,
}: {
	"tag":      string;
	"props"?:   Nullish<Props>;
	"escapes"?: Nullish<LuxHtmlEscapes>;
}): Promise<Nullish<string[]>> {
	if (props == null) {
		return undefined;
	} else {
		const drawnProps = await Promise.all(
			sortProps(props)
			.map<[string, unknown]>(([key, value]) => (
				[Text.deprefix("_", key), value]
			))
			.map(([key, value]) => drawProp({
				"escapes": escapes,
				"name":    key,
				"tag":     tag,
				"value":   value,
			}))
		);
		return (
			// this needs to be two separate .filter() calls
			// for typescript to comprehend
			// po the first filters out nonstrings
			drawnProps
			.filter(it => it != null)
			.filter(it => it !== "")
		);
	}
}


function drawDoctypeTag({
	doctype,
	settings,
}: {
	"doctype":  Nullish<string>;
	"settings": LuxSettingsInterface;
}): Promise<string> {
	const zoDoctype = (
		settings.allCapsDoctype ?
		"DOCTYPE" :
		"doctype"
	);
	const badDoctype = doctype != null && (
		settings.allowNonHtmlDoctype ?
		doctype.includes(">") :
		doctype.trim().toLowerCase() !== "html"
	);
	const theDoctype = (doctype ?? "html").trim();
	return (
		badDoctype ?
		Fail(LuxError.invalidDoctype({
			"doctype": theDoctype,
		})) :
		Ok(`<!${zoDoctype} ${theDoctype}>`)
	);
}


function drawCommentStart(): string {
	return "<!--";
}


function drawCommentEnd(): string {
	return "-->";
}


function isInvalidComment(content: string): boolean {
	// https://html.spec.whatwg.org/multipage/syntax.html#comments
	return (
		content.startsWith(">")  ||
		content.startsWith("->") ||
		content.endsWith("<!-")  ||
		content.includes("<!--") ||
		content.includes("-->")  ||
		content.includes("--!>")
	);
}


function drawComment({
	children,
	indentation,
	metadata,
	settings,
}: {
	"children":    LuxRenderable[] | undefined;
	"indentation": number;
	"metadata":    LuxNodeMetadata;
	"settings":    LuxSettingsInterface;
}): Promise<string> {
	const indentationString = (
		WhenToNewlineBetweenChildren[metadata["layout"]] ?
		indentationStringAtDepth({
			"indentation": indentation,
			"settings":    settings,
		}) :
		""
	);
	const demptyChildren = children?.filter(childIsDempty);
	const stringChildren = demptyChildren?.filter(it => (
		typeof it === "string"
	));
	if (
		demptyChildren != null &&
		stringChildren != null &&
		demptyChildren.length !== stringChildren.length
	) {
		return Fail(LuxError.commentPassedNonStringChildren({
			"shallowChildren": drawChildrenShallowly(demptyChildren),
		}));
	} else {
		const contents = (
			stringChildren
			?.map(it => it.trimEnd())
			?.join(indentationString)
		) ?? "";
		const commentStart = drawCommentStart();
		const commentEnd   = drawCommentEnd();
		const trimmedContents = (
			Text.deprefix(commentStart, Text.desuffix(commentEnd, contents))
		);
		return (
			isInvalidComment(trimmedContents) ?
			Fail(LuxError.invalidComment({ "contents": contents })) :
			Ok(trimmedContents)
		);
	}
}


function drawStartingTagWithoutProps({
	tag,
	isVoid,
	trailingSlash,
}: {
	"tag":           string;
	"isVoid":        boolean;
	"trailingSlash": LuxTrailingSlashMode;
}): string {
	return (
		!isVoid                          ? `<${tag}>` :
		trailingSlash === "compact"     ||
		trailingSlash === "comfortable"  ? `<${tag}/>` :
		trailingSlash === "spacious"     ? `<${tag} />` :
		unreachable(trailingSlash)
	);
}


function drawStartingTagWithProps({
	tag,
	drawnProps,
	startSpace,
	middleSpace,
	endSpace,
	isVoid,
}: {
	"tag":         string;
	"drawnProps":  string[];
	"startSpace":  string;
	"middleSpace": string;
	"endSpace":    string;
	"isVoid":      boolean;
}): string {
	const joinedProps = drawnProps.join(middleSpace);
	return (
		!isVoid ?
		`<${tag}${startSpace}${joinedProps}${endSpace}>` :
		`<${tag}${startSpace}${joinedProps}${endSpace}/>`
	);
}


async function drawStartingTag({
	tag,
	props,
	metadata,
	settings,
	escapes,
	indentation,
}: {
	"tag":         string;
	"props"?:      Nullish<Props>;
	"metadata":    LuxNodeMetadata;
	"settings":    LuxSettingsInterface;
	"escapes"?:    Nullish<LuxHtmlEscapes>;
	"indentation": number;
}): Promise<string> {
	if (!LuxRegex.tagName().test(tag)) {
		return Fail(LuxError.invalidTagName({ "tag": tag }));
	} else {
		const drawnProps = await drawProps({
			"tag":     tag,
			"props":   props,
			"escapes": escapes,
		});
		const isVoid        = metadata["void"];
		const trailingSlash = settings.trailingSlash;
		if (drawnProps == null || drawnProps.length === 0) {
			return drawStartingTagWithoutProps({
				"tag":           tag,
				"isVoid":        isVoid,
				"trailingSlash": trailingSlash,
			});
		} else {
			const startSpace = (
				metadata["attributes"] === "spacious" ?
				indentationStringAtDepth({
					"indentation": indentation + 1,
					"settings":    settings,
				}) :
				" "
			) || " ";
			const endSpace = (
				metadata["attributes"] === "spacious" ?
				indentationStringAtDepth({
					"indentation": indentation,
					"settings":    settings,
				}) :
				isVoid && (
					trailingSlash === "comfortable" ||
					trailingSlash === "spacious"
				) ?
				" " :
				""
			);
			return drawStartingTagWithProps({
				"tag":         tag,
				"drawnProps":  drawnProps,
				"startSpace":  startSpace,
				"middleSpace": startSpace,
				"endSpace":    endSpace,
				"isVoid":      isVoid,
			});
		}
	}
}


function drawStartingTagSafe({ tag }: { "tag": string }): string {
	return drawStartingTagWithoutProps({
		"tag":           tag,
		"isVoid":        false,
		"trailingSlash": "comfortable",
	});
}


function drawEndingTag({ tag }: { "tag": string }): Promise<string> {
	return (
		!LuxRegex.tagName().test(tag) ?
		Fail(LuxError.invalidTagName({ "tag": tag })) :
		Ok(drawEndingTagSafe({ tag }))
	);
}


function drawEndingTagSafe({ tag }: { "tag": string }): string {
	return `</${tag}>`;
}


function drawNodeShallowly(node: LuxNodeInterface): string {
	const type = node.type;
	switch (type) {
		case "html":
		case "doctype":
		case "comment":
		case "context": {
			return `<[${type} node] />`;
		}
		case "fragment":
		case "atomic":
		case "virtual": {
			const tag   = getTag(node);
			const start = drawStartingTagSafe({ "tag": tag });
			const end   = drawEndingTagSafe({ "tag": tag });
			return `${start}...${end}`;
		}
		default: {
			return unreachable(node);
		}
	}
}


function drawChildShallowly(child: LuxRenderable): string {
	return (
		child == null               ||
		typeof child === "boolean"   ? "" :
		typeof child === "string"    ? child :
		typeof child === "number"   ||
		typeof child === "bigint"    ? String(child) :
		typeof child === "function"  ? Display.display(child) :
		drawNodeShallowly(child)
	);
}


function drawChildrenShallowly(children: LuxRenderable[]): string {
	return (
		children
		.map(drawChildShallowly)
		.map(it => it.trim())
		.filter(it => it !== "")
		.join("\n")
	);
}


function resolveNode({
	node,
	documentType,
	parentChain,
	settings,
}: {
	"node":         LuxNodeInterface;
	"documentType": LuxDocumentType;
	"parentChain":  LuxParentChain;
	"settings":     LuxSettingsInterface;
}): Promise<LuxResolvedNodeData> {
	const tag           = getTag(node);
	const props         = getProps(node);
	const directives    = getDirectives(node);
	const children      = getChildren(node);
	const hasOnlyText   = children?.every(childIsPrimitive) ?? true;
	const flatHtmlTag   = tag === "html" && !settings.indentHtmlTag;
	const defaultLayout = (
		tag === ""  ? "fragment" :
		hasOnlyText ? "inline" :
		flatHtmlTag ? "stacked" :
		"block"
	);
	const defaultIsVoid = (
		documentType === "xml" ? (
			settings.xmlEmptyElementsVoid &&
			(children?.every(childIsEmpty) ?? true)
		) : (
			settings.htmlVoidElements[tag] ?? false
		)
	);
	const defaultMetadata = {
		...DefaultMetadata,
		"layout": defaultLayout,
		"void":   defaultIsVoid,
	} as const;
	return resolveDirectives({
		"directives":  directives,
		"props":       props,
		"metadata":    defaultMetadata,
		"parentChain": parentChain,
		"tag":         tag,
	});
}


export async function render(
	children:  LuxChildren | Promise<LuxChildren>,
	settings?: Partial<LuxSettingsInterface>,
): Promise<string> {
	const renderer = new LuxRenderer(settings);
	await renderer.traverse(await children);
	return renderer.state;
}


export async function renderSite(
	pages:     LuxRendererPageRecord,
	settings?: Partial<LuxSettingsInterface> | undefined,
): Promise<LuxRendererCookedPageRecord> {
	return Object.fromEntries<string>(
		await Promise.all(
			Object.entries<LuxComponent<{}, undefined>>(pages)
			.map<Promise<readonly [string, string]>>(
				async ([fileName, page]) => {
					const document     = $(page, null);
					const renderedPage = await render(document, settings);
					return [fileName, renderedPage] as const;
				},
			),
		),
	);
}


export async function runSite(
	pages:    LuxRendererPageRecord,
	settings: Partial<LuxSettingsInterface> | undefined,
	callback: (fileName: string, contents: string) => void | Promise<void>,
): Promise<void> {
	const cookedSite = await renderSite(pages, settings);
	await Promise.all(
		Object.entries<string>(cookedSite)
		.map(([name, contents]) => callback(name, contents)),
	);
}


class LuxRenderer extends LuxTraverser<string> {
	readonly #escapeInProps:     LuxHtmlEscapes;
	readonly #escapeInText:      LuxHtmlEscapes;
	readonly #settings:          LuxSettings;
	readonly #settingsWereEmpty: boolean;
	#documentType:               LuxDocumentType;
	#indentation:                number = 0;

	constructor(settings?: Partial<LuxSettingsInterface> | undefined) {
		super("");
		this.#settings          = new LuxSettings(settings);
		this.#settingsWereEmpty = settings == null || Record.isEmpty(settings);
		this.#documentType      = this.#settings.documentType;
		this.#escapeInProps     = {
			...this.#settings.additionalEscapes,
			...AlwaysEscapeInProps,
		};
		this.#escapeInText = {
			...this.#settings.additionalEscapes,
			...AlwaysEscapeInText,
		};
	}


	readonly #resolve: (
		node: LuxNodeInterface,
	) => Promise<LuxResolvedNodeData> = cached(node => {
		return resolveNode({
			"node":         node,
			"documentType": this.#documentType,
			"parentChain":  this.parentChain,
			"settings":     this.#settings,
		});
	});


	#setIndentationToHigher(): void {
		this.#indentation++;
	}


	#setIndentationToLower(): void {
		if (this.#indentation <= 0) {
			panic(LuxParadox.asymmetricIndentation());
		} else {
			this.#indentation--;
		}
	}


	#setStateToWriteNewline(): void {
		this.state = this.state.trimEnd() + indentationStringAtDepth({
			"indentation": this.#indentation,
			"settings":    this.#settings,
		});
	}


	#setStateToWriteSpace(): void {
		this.state += " ";
	}


	#setStateToWriteRawText(text: string | number | bigint): void {
		this.state += String(text);
	}


	#setStateToWriteText(text: string | number | bigint): void {
		this.state += escapeHtml(
			String(text),
			this.#escapeInText,
		);
	}


	async #asyncDoAtStart(): Promise<void> {
		if (!this.#settingsWereEmpty) {
			await LuxSettings.validateThem(this.#settings);
		}
	}


	#doAtEnd(): void {
		if (this.#settings.finalNewline) {
			this.#setStateToWriteNewline();
		}
	}


	#doAtText(text: string | number | bigint): void {
		this.#setStateToWriteText(text);
	}


	#doAtRawHtml(it: LuxNodeInterface<"html">): void {
		this.#setStateToWriteRawText(it.inner.content ?? "");
	}


	async #asyncDoAtDoctype(it: LuxNodeInterface<"doctype">): Promise<void> {
		this.#setStateToWriteRawText(await drawDoctypeTag({
			"doctype":  it.inner.doctype,
			"settings": this.#settings,
		}));
	}


	async #asyncDoAtComment(it: LuxNodeInterface<"comment">): Promise<void> {
		const resolvedNode = await this.#resolve(it);
		await this.#asyncDoBeforeLeaf(it);
		this.#setStateToWriteRawText(await drawComment({
			"children":    it.inner.children,
			"indentation": this.#indentation,
			"metadata":    resolvedNode["metadata"],
			"settings":    this.#settings,
		}));
		await this.#asyncDoAfterLeaf(it);
	}


	async #asyncDoBeforeLeaf(it: LuxNodeInterface): Promise<void> {
		const type          = it.type;
		const tag           = getTag(it);
		const children      = getChildren(it);
		const childrenExist = (
			children != null &&
			!children.every(childIsEmpty)
		);
		const isHtmlVoidButHasChildren = (
			this.#documentType === "html" &&
			tag in this.#settings.htmlVoidElements &&
			childrenExist
		);
		if (isHtmlVoidButHasChildren) {
			return Fail(LuxError.childrenInVoid({
				"length":          children.length ?? 0,
				"shallowChildren": drawChildrenShallowly(children),
				"tag":             tag,
				"voidElements":    Object.keys(
					this.#settings.htmlVoidElements,
				).toSorted(),
			}));
		} else {
			const resolvedNode = await this.#resolve(it);
			const {
				"metadata": {
					"layout": layout,
					"left":   left,
				},
			} = resolvedNode;
			if (left) {
				this.#setStateToWriteSpace();
			}
			if (tag !== "") {
				this.#setStateToWriteRawText(await drawStartingTag({
					...resolvedNode,
					"tag":         tag,
					"escapes":     this.#escapeInProps,
					"settings":    this.#settings,
					"indentation": this.#indentation,
				}));
			}
			if (type === "comment") {
				this.#setStateToWriteRawText(drawCommentStart());
			}
			if (childrenExist || type === "comment") {
				if (WhenToIndentChildren[layout]) {
					this.#setIndentationToHigher();
				}
				if (WhenToNewlineAroundChildren[layout]) {
					this.#setStateToWriteNewline();
				}
			}
		}
	}


	async #asyncDoAmidstLeaf(it: LuxNodeInterface): Promise<void> {
		const { "metadata": { layout } } = await this.#resolve(it);
		if (WhenToNewlineBetweenChildren[layout]) {
			this.#setStateToWriteNewline();
		}
	}


	async #asyncDoAfterLeaf(it: LuxNodeInterface): Promise<void> {
		const type          = it.type;
		const tag           = getTag(it);
		const children      = getChildren(it);
		const childrenExist = children != null && children.length > 0;
		const {
			"metadata": {
				"layout":  layout,
				"newline": newline,
				"right":   right,
				"void":    isVoid,
			},
		} = await this.#resolve(it);
		if (childrenExist || type === "comment") {
			if (WhenToIndentChildren[layout]) {
				this.#setIndentationToLower();
			}
			if (WhenToNewlineAroundChildren[layout]) {
				this.#setStateToWriteNewline();
			}
		}
		if (tag !== "" && !isVoid) {
			this.#setStateToWriteRawText(await drawEndingTag({ "tag": tag }));
		}
		if (type === "comment") {
			this.#setStateToWriteRawText(drawCommentEnd());
		}
		if (newline) {
			this.#setStateToWriteNewline();
		}
		if (right && !newline) {
			this.#setStateToWriteSpace();
		}
	}


	override run: LuxTraverserCallback = async ({ at, when, it }) => {
		switch (at) {
			case "virtual": break;
			case "atomic": {
				switch (when) {
					case "before": await this.#asyncDoBeforeLeaf(it); break;
					case "amidst": await this.#asyncDoAmidstLeaf(it); break;
					case "after":  await this.#asyncDoAfterLeaf(it);  break;
					default:       unreachable(when);
				} break;
			}
			case "fragment": {
				switch (when) {
					case "before": await this.#asyncDoBeforeLeaf(it); break;
					case "amidst": await this.#asyncDoAmidstLeaf(it); break;
					case "after":  await this.#asyncDoAfterLeaf(it);  break;
					default:       unreachable(when);
				} break;
			}
			case "context": {
				switch (when) {
					case "amidst": await this.#asyncDoAmidstLeaf(it); break;
					default:                                          break;
				} break;
			}
			case "text":    this.#doAtText(it);               break;
			case "html":    this.#doAtRawHtml(it);            break;
			case "comment": await this.#asyncDoAtComment(it); break;
			case "doctype": await this.#asyncDoAtDoctype(it); break;
			case "start":   await this.#asyncDoAtStart();     break;
			case "end":     this.#doAtEnd();                  break;
			default:        unreachable(at);
		}
	}
}



/*╶─────────────────────────────────────────────────────────────╴*\
│                                                                 │
│       %%%%%%   %%%%%    %%%%%     %%%%    %%%%%     %%%%%       │
│       %%       %%  %%   %%  %%   %%  %%   %%  %%   %%           │
│       %%%%%    %%%%%    %%%%%    %%  %%   %%%%%     %%%%        │
│       %%       %%  %%   %%  %%   %%  %%   %%  %%       %%       │
│       %%%%%%   %%  %%   %%  %%    %%%%    %%  %%   %%%%%        │
│                                                                 │
\*╶─────────────────────────────────────────────────────────────╴*/



type Details = Nullish<AnyObject> | void;

type LuxErrorOf<T extends Details> = (
	Nullish<{}> | void extends T ?
	(details?: T) => LuxError :
	(details:  T) => LuxError
);

type LuxParadoxOf<T extends Details> = (
	Nullish<{}> | void extends T ?
	(details?: T) => LuxParadox :
	(details:  T) => LuxParadox
);


function luxErrorOf(message: string): (
	details?: Details,
) => LuxError {
	return function self(details) {
		return new LuxError(self, message, details);
	};
}


function luxParadoxOf(message: string): (
	details?: AnyObject | void,
) => LuxParadox {
	return function self(details) {
		return new LuxParadox(self, message, details);
	};
}


class LuxErrorOrParadox extends Error {
	readonly code:    string | undefined;
	readonly details: Details;

	constructor(
		fn:       Function,
		message:  string,
		details?: Details,
	) {
		const formattedMessage = Display.format(message, details ?? undefined);
		super(formattedMessage);
		const me = this.constructor;
		const entries: [string, unknown][] = Object.entries(me);
		const code = entries.find(([, value]) => value === fn)?.[0];
		this.code    = code;
		this.details = details;
		this.message = formattedMessage;
		this.name    = `${me.name} (${code})`;
	}
}


class LuxError   extends LuxErrorOrParadox {}
class LuxParadox extends LuxErrorOrParadox {}


namespace LuxError {
	export const childrenInVoid: LuxErrorOf<{
		"length":          number;
		"shallowChildren": string;
		"tag":             string;
		"voidElements":    string[];
	}> = luxErrorOf(
		"children of length {{length}} were found in the void element " +
		"<{{tag}}/>, but it is an HTML void element " +
		"(known HTML void elements: {{voidElements|d}})\n" +
		"the following children would have been rendered:\n" +
		"<>\n" +
		"{{shallowChildren|S}}\n" +
		"</>",
	);


	export const classListWrongType: LuxErrorOf<{
		"tag":   string;
		"type":  string;
		"value": unknown;
	}> = luxErrorOf(
		"a 'style:set' directive on element <{{tag}}/> was set to " +
		"something other than undefined, null, a boolean, a string, " +
		"a plain JavaScript object, or an iterable of the above; " +
		"found type: {{type|d}}. the exact value was: {{value|d}}",
	);


	export const commentPassedNonStringChildren: LuxErrorOf<{
		"shallowChildren": string;
	}> = luxErrorOf(
		"a non-empty, non-string element was found among the children " +
		"of a comment node. comment nodes may only contain strings or " +
		"empty children (undefined, null, booleans) as children.\n" +
		"the following children would have been rendered:\n" +
		"<>\n" +
		"{{shallowChildren|S}}\n" +
		"</>",
	);


	export const componentReturnedUndefined: LuxErrorOf<{
		"tag": string;
		"lux": LuxComponentKernelInterface;
		"fn":  Function;
	}> = luxErrorOf(
		"the custom component <{{tag}}/> returned `undefined`, " +
		"which is disallowed by luxscript in order to prevent the common " +
		"mistake of returning nothing from a curly-brace arrow function. " +
		"if you really intend to render nothing, return `null` instead.\n" +
		"the following `lux` object was passed: {{lux|d}}.\n" +
		"source code of the component:\n" +
		"```\n" +
		"{{fn|S}}\n" +
		"```",
	);


	export const contextNotProvided: LuxErrorOf<{
		"contextName": string;
	}> = luxErrorOf(
		"context {{contextName|d}} was accessed in a component that " +
		"wasn't located inside a provider for the context",
	);


	export const createElementWrongTypes: LuxErrorOf<{
		"tag":       unknown;
		"props":     unknown;
		"tagType":   string;
		"propsType": string;
	}> = luxErrorOf(
		"element factory was passed arguments of wrong types " +
		"(or unrecognized symbols); expected string, function, or " +
		"one of the recognized symbols as the first argument " +
		"and plain object, null, or undefined as the second argument. " +
		"found type {{tagType|d}} for the first argument " +
		"and type {{propsType|d}} for the second argument. " +
		"exact values passed were: " +
		"$({{tag|d}}, {{props|d}})\n" +
		"hint: if the tag was 'undefined', perhaps you wrote " +
		"a JSX fragment ('<>...</>') and your JSX transpiler is " +
		"configured wrong. make sure your `jsxFragmentFactory` or similar " +
		"is defined correctly.",
	);


	export const functionOutsideVirtualChildren: LuxErrorOf<{
		"fn": Function;
	}> = luxErrorOf(
		"{{fn|d}} (a function) was found on the surface level of the " +
		"node tree. functions are only allowed as children of " +
		"custom components that consume them, and may not leak " +
		"to the top level.\n" +
		"source code of the function:\n" +
		"```\n" +
		"{{fn|S}}\n" +
		"```",
	);


	export const invalidComment: LuxErrorOf<{
		"contents": string;
	}> = luxErrorOf(
		"found invalid comment contents, containing forbidden substrings " +
		"that look like comment node delimiters: \n" +
		"```\n" +
		"{{contents|S}}\n" +
		"```",
	);


	export const invalidDoctype: LuxErrorOf<{
		"doctype": string;
	}> = luxErrorOf(
		"found invalid doctype declaration, either not a case variant of " +
		"'html' or containing a `>` character: \n" +
		"```\n" +
		"{{doctype|S}}\n" +
		"```\n" +
		"hint: if this is an extended doctype declaration (not just a case " +
		"variant of 'html') and it does not contain a `>` character, set " +
		"'allowNonHtmlDoctype' to 'true' in your renderer settings to make " +
		"luxscript allow it."
	);


	export const invalidResolvedName: LuxErrorOf<{
		"name":         string;
		"parentNames":  string[];
		"replacements": Map<string, string>;
		"resolvedName": string;
		"tag":          string;
	}> = luxErrorOf(
		"invalid ID or class name {{resolvedName|d}} was found " +
		"on element <{{tag}}/> after resolving placeholders " +
		"(original string with placeholders was {{name|d}}; " +
		"list of replacements detected was {{replacements|d}}; " +
		"the parent chain was {{parentNames|d}})",
	);


	export const invalidTagName: LuxErrorOf<{
		"tag": string;
	}> = luxErrorOf(
		"an element with an invalid tag name {{tag|d}} was found. " +
		"tag names must be non-empty and may not contain certain " +
		"characters such as `/` or `>`",
	);


	export const malformedPropName: LuxErrorOf<{
		"name": string;
		"tag":  string;
	}> = luxErrorOf(
		"a malformed attribute name {{name|d}} was found on " +
		"element <{{tag}}/>. attribute names must be non-empty and " +
		"may not contain certain characters such as `/`, `=`, or `>`",
	);


	export const multipleIds: LuxErrorOf<{
		"annotation": LuxAnnotationLike;
	}> = luxErrorOf(
		"an annotation may only have at most 1 ID, but " +
		"multiple IDs were found inside of " +
		"annotation {{annotation|d}}",
	);


	export const notEnoughParents: LuxErrorOf<{
		"length":         number;
		"name":           string;
		"parentNames":    string[];
		"requiredLength": number;
		"tag":            string;
	}> = luxErrorOf(
		"parent chain too short in the element " +
		"<{{tag}}/> when resolving name {{name|d}}; " +
		"required parent chain length {{requiredLength}}; " +
		"found actual parent chain length {{length}}).\n" +
		"the parent chain was {{parentNames|d}}",
	);


	export const picoparserDidntFindTag: LuxErrorOf<{
		"componentSet": Set<string>;
		"tag":          string;
	}> = luxErrorOf(
		"Picoparser encountered a tag named {{tag|d}} " +
		"that was not found in the component record.\n" +
		"the set of components was {{componentSet|d}}",
	);


	export const picoparserEncounteredWrongNode: LuxErrorOf<{
		"nodeType": string;
		"snippet":  string;
	}> = luxErrorOf(
		"Picoparser encountered an invalid type of XML node " +
		"({{nodeType|d}}). Picoparser snippets only support " +
		"XML elements (like `<div>...</div>`) and plain text.\n" +
		"the following snippet was passed:\n" +
		"```\n" +
		"{{snippet|S}}\n" +
		"```",
	);


	export const primitivePropWrongType: LuxErrorOf<{
		"name":  string;
		"tag":   string;
		"type":  string;
		"value": unknown;
	}> = luxErrorOf(
		"attempt to print a primitive attribute of type {{type|d}} " +
		"when rendering element <{{tag}}/> " +
		"(prop name was {{name|d}}, value was {{value|d}}). " +
		"primitive attributes may only be undefined, null, " +
		"booleans, strings, numbers, or bigints",
	);


	export const settingsWrongType: LuxErrorOf<{
		"expectedType": string;
		"path":         string;
		"settings":     LuxSettingsInterface;
		"type":         string;
		"value":        unknown;
	}> = luxErrorOf(
		"the setting '{{path}}' was found to have the wrong type " +
		"(expected type: {{expectedType|d}}; actual value: {{value|d}}; " +
		"actual type: {{type|d}}). " +
		"the full settings object was {{settings|d}}",
	);


	export const styleSetHasNonPrimitive: LuxErrorOf<{
		"key":   string;
		"tag":   string;
		"type":  string;
		"value": unknown;
	}> = luxErrorOf(
		"a 'style:set' directive on element <{{tag}}/> was set to an " +
		"object with a key {{key|d}} mapped to a non-primitive value; " +
		"found type {{type|d}}. properties in a 'style:set' object " +
		"may only be undefined, null, booleans, strings, numbers, " +
		"or bigints. the exact value found was: {{value|d}}",
	);


	export const styleSetWrongType: LuxErrorOf<{
		"tag":   string;
		"type":  string;
		"value": unknown;
	}> = luxErrorOf(
		"a 'style:set' directive on element <{{tag}}/> was set to " +
		"something other than undefined, null, a boolean, a string, " +
		"or a plain JavaScript object; found type: {{type|d}}. " +
		"the exact value was: {{value|d}}",
	);


	export const traversedChildWrongType: LuxErrorOf<{
		"child": unknown;
		"type":  string;
	}> = luxErrorOf(
		"while traversing nodes of a node tree, a child with a wrong type " +
		"was found; expected primitive (undefined, null, boolean, string, " +
		"number, bigint), or another node; found type {{type|d}}. the " +
		"exact value found was {{child|d}}.\n" +
		"hint: if this was an array, flatten it; the element factory can " +
		"accept single-depth arrays among its children, but not higher.\n" +
		"hint: if this was a Promise, await it; you can always make the " +
		"containing component async.",
	);
}


namespace LuxParadox {
	export const asymmetricContexts: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with contexts internally! " +
		"a context was popped more often than it was pushed.",
	);


	export const asymmetricIndentation: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the Renderer class internally! " +
		"the indentation level went down more often than it went up.",
	);


	export const asymmetricParentChain: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the Traverser class internally! " +
		"a parent chain was popped more often than it was pushed.",
	);


	export const createElementNullProps: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the element factory internally! " +
		"one of two equal copies of the second argument is apparently " +
		"nullish, while the other isn't.",
	);


	export const impossibleResolvandName: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with directives name resolution internally! " +
		"a placeholder slot was found in the second traversal through a " +
		"resolvand name, but not in the first traversal.",
	);
}
