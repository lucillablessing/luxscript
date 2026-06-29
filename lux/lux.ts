import { parseXml,
         XmlDocument,
         XmlElement,
         XmlNode,
         XmlText }          from '@rgrove/parse-xml';
import { Add,
         AllKeysFrom,
         AssertExtends,
         FunctionOf,
         Merge,
         Nullish,
         PartialExcept,
         ReplaceParameter,
         Tail,
         Undepartial }      from "./types.ts";
import { Fail,
         Ok,
         compare,
         demptyOr,
         deprefix,
         desuffix,
         display,
         displayArray,
         displayFunction,
         displayRecord,
         format,
         isEmptyRecord,
         never,
         promiseReduce,
         putFirst,
         putThisBeforeThat,
         toKebabCase }      from "./helpers.ts";



// #region globals
// ===============

type Stringish   = string | number;
type Undefullean = undefined | null | boolean;

type SyncAction<T>  = (input: T) => void;
type AsyncAction<T> = (input: T) => Promise<void>;

// #endregion



// #region Core
// ============

export interface LuxIntrinsicElements {}

type LuxIntrinsicElementsDefault = Record<(
	| keyof HTMLElementTagNameMap
	| keyof HTMLElementDeprecatedTagNameMap
	| keyof SVGElementTagNameMap
	| keyof MathMLElementTagNameMap
), Record<string, unknown>>;

type AreIntrinsicElementTypingsGiven = (
	( {} extends LuxIntrinsicElements
	? false
	: true )
);

type LuxIntrinsicElementsInternal = (
	( AreIntrinsicElementTypingsGiven extends true
	? LuxIntrinsicElements
	: LuxIntrinsicElementsDefault )
);

export type TagName = Extract<keyof LuxIntrinsicElementsInternal, string>;

export type Props    = object;
export type AnyProps = Record<string, unknown>;
export type PropsOf<
	T extends TagName,
	P extends Props = {},
> = (
	( AreIntrinsicElementTypingsGiven extends true
	? LuxIntrinsicElementsInternal[T]
	: {} )
) & LuxPureProps<P>;

export type LuxDeclareIntrinsicElements<
	E extends Record<string, Record<string, unknown>>
> = {
	[T in keyof E]: Merge<Undepartial<E[T]>, LuxDirectivesAndChildren>;
};

export type Prop<
	T extends TagName,
	K extends keyof LuxIntrinsicElementsInternal[T] | undefined,
> = LuxIntrinsicElementsInternal[T][NonNullable<K>];

export type LuxPureProps<
	P extends Props = Props,
> = LuxDirectivesRemovedFrom<LuxChildrenRemovedFrom<P>>;

type LuxComponentProps<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAddedTo<LuxPureProps<P>, C>;

type LuxComponentIntrinsicProps<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAddedTo<PropsOf<T, P>, C>;

type LuxComponentKernelInterface<
	C extends LuxRenderable = LuxRenderable,
> = {
	__id:       symbol;
	directives: LuxDirectivesLike;
	children:   LuxChildrenOfShape<C>;
};

export type LuxComponentIn<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = [LuxComponentProps<P, C>, LuxComponentKernel<C>];

type LuxComponentIntrinsicIn<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = [LuxComponentIntrinsicProps<T, P, C>, LuxComponentKernel<C>];

export type LuxComponentOut = LuxRenderable | Promise<LuxRenderable>;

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
type LuxElementType  = string | LuxAnyComponent;

type LuxNodeInnerCommonKeys<
	C extends LuxRenderable = LuxRenderable,
> = Undepartial<{
	directives: LuxDirectivesLike;
	children:   C[];
}>;

type LuxDoctypeNodeInner = Undepartial<{
	doctype: string;
}>;

type LuxFragmentNodeInner = LuxNodeInnerCommonKeys;

type LuxContextNodeInner<M> = Merge<LuxNodeInnerCommonKeys, {
	context: LuxContextInterface<M>;
}>;

type LuxAtomicNodeInner = Merge<LuxNodeInnerCommonKeys, {
	tag:    string;
	props?: Nullish<Props>;
}>;

type LuxVirtualNodeInner<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = Merge<LuxNodeInnerCommonKeys<C>, {
	tag:   LuxComponent<P, C>;
	props: LuxPureProps<P>;
}>;

type LuxContextNodeInnerExistential = <R>(
	resolver: <M>(
		inner: LuxContextNodeInner<M>,
	) => R,
) => R;

type LuxVirtualNodeInnerExistential = <R>(
	resolver: <P extends Props, C extends LuxRenderable>(
		inner: LuxVirtualNodeInner<P, C>,
	) => R,
) => R;

type LuxNodeKind = (
	| "doctype"
	| "fragment"
	| "context"
	| "atomic"
	| "virtual"
);

type LuxNodeInner<
	K extends LuxNodeKind = LuxNodeKind,
> = AssertExtends<AllKeysFrom<LuxNodeKind>, {
	"doctype":  LuxDoctypeNodeInner;
	"fragment": LuxFragmentNodeInner;
	"context":  LuxContextNodeInnerExistential;
	"atomic":   LuxAtomicNodeInner;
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
	| Undefullean
	| Stringish
	| Function
	| LuxNodeInterface
);

export type LuxForwardPipeIn<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxComponentIntrinsicIn<T, P, C>;

export type LuxForwardPipeOut<
	T extends TagName       = TagName,
	C extends LuxRenderable = LuxRenderable,
> = LuxComponentIntrinsicIn<T, {}, C>;

export type LuxForwardPipe<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = (
	...inputs: LuxForwardPipeIn<T, P, C>
) => LuxForwardPipeOut<T, C>;

type LuxCreateElementAtomicInputs<
	T extends TagName       = TagName,
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAfter<[
	T,
	Nullish<LuxDirectivesAddedTo<PropsOf<T>>>,
], C>;

type LuxCreateElementVirtualInputs<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAfter<[
	LuxComponent<P, C>,
	LuxDirectivesAddedTo<NoInfer<P>>,
], C>;

type LuxCreateElementVirtualInputsNullProps<
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAfter<[
	LuxComponent<Props, C>,
	null | undefined,
], C>;

type LuxCreateElementVirtualInputsOpaqueProps<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = LuxChildrenAfter<[
	LuxComponent<P, C>,
	LuxDirectivesAddedTo<Props>,
], C>;

type LuxCreateElementAtomicInputsDistributive<
	T extends TagName       = TagName,
	C extends LuxRenderable = LuxRenderable,
> = T extends T ? LuxCreateElementAtomicInputs<T, C> : never;

type LuxCreateElementAtomicInputsUniversal<
	C extends LuxRenderable = LuxRenderable,
> = LuxCreateElementAtomicInputsDistributive<TagName, C>;

type LuxCreateElementInputs<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = (
	| LuxCreateElementAtomicInputsUniversal<C>
	| LuxCreateElementVirtualInputsNullProps<C>
	| LuxCreateElementVirtualInputs<P, C>
);

type LuxCreateElementInputsOpaqueProps<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = (
	| LuxCreateElementAtomicInputsUniversal<C>
	| LuxCreateElementVirtualInputsNullProps<C>
	| LuxCreateElementVirtualInputsOpaqueProps<P, C>
);


export function forward<
	T extends TagName,
	P extends Props,
	C extends LuxRenderable,
>(
	[props, lux]: LuxComponentIntrinsicIn<T, P, C>,
	f?:           Nullish<LuxForwardPipe<T, P, C>>,
): Tail<LuxCreateElementAtomicInputs<T, C>> {
	const forwarded = f?.(props, lux) ?? [props, lux];
	const [{ $$, ...newProps }, newLux] = forwarded;
	// if f returns different children in props vs in the
	// component kernel, we prefer the props.
	// otherwise we'd need a .withChildren() method on the
	// component kernel, and that makes it invariant instead
	// of covariant, which breaks the definition of the type
	// LuxAnyComponent meant to be the supertype of all
	// component types, and makes it inexpressible without
	// using `any`.
	return [{ ...newLux.directives, ...newProps }, $$];
}


export function createElement<
	P extends Props,
	C extends LuxRenderable,
>(...inputs: LuxCreateElementInputs<P, C>): LuxNodeInterface {
	const [tag0, props0, ...childrenren]                          = inputs;
	const [tag1, props1]: LuxCreateElementInputsOpaqueProps<P, C> = inputs;
	const directives = isolateDirectives(props0);
	const children   = flatDemptyChildren(childrenren);
	switch (true) {
		case (typeof tag0 === "string" && typeof tag1 === "string"): {
			return new LuxAtomicNode({
				tag:        tag0,
				directives: directives,
				children:   children,
				props:      cleanseDirectives(props0 ?? {}),
			});
		}
		case (typeof tag0 === "string" || typeof tag1 === "string"): {
			luxParadox();
		}
		case (props0 == null && props1 == null): {
			return new LuxVirtualNode({
				tag:        tag1,
				directives: directives,
				children:   children,
				props:      {},
			});
		}
		case (props0 == null || props1 == null): {
			luxParadox();
		}
		default: {
			return new LuxVirtualNode({
				tag:        tag1,
				directives: directives,
				children:   children,
				props:      cleanseDirectives(props0),
			});
		}
	}
}


class LuxDoctypeNode implements LuxNodeInterface<"doctype"> {
	readonly type = "doctype";
	readonly inner: LuxDoctypeNodeInner;

	constructor(inner: LuxDoctypeNodeInner) {
		this.inner = inner;
	}
}


class LuxAtomicNode implements LuxNodeInterface<"atomic"> {
	readonly type = "atomic";
	readonly inner: LuxAtomicNodeInner;

	constructor(inner: LuxAtomicNodeInner) {
		this.inner = inner;
	}
}


class LuxContextNode<M> implements LuxNodeInterface<"context"> {
	readonly type = "context";
	readonly inner: LuxContextNodeInnerExistential;

	constructor(inner: LuxContextNodeInner<M>) {
		this.inner = resolver => resolver(inner);
	}
}


class LuxFragmentNode implements LuxNodeInterface<"fragment"> {
	readonly type = "fragment";
	readonly inner: LuxFragmentNodeInner;

	constructor(inner: LuxFragmentNodeInner) {
		this.inner = inner;
	}
}


class LuxVirtualNode<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> implements LuxNodeInterface<"virtual"> {
	readonly type = "virtual";
	readonly inner: LuxVirtualNodeInnerExistential;

	constructor(inner: LuxVirtualNodeInner<P, C>) {
		this.inner = resolver => resolver(inner);
	}
}


export namespace LuxInnateComponents {
	export const Doctype: LuxComponent<{ is?: Nullish<string> }> = (
		({ is }) => (
			new LuxDoctypeNode({
				doctype: is ?? undefined,
			})
		)
	);


	export const Fragment: LuxComponent = (
		(_, lux) => (
			new LuxFragmentNode({
				directives: lux.directives,
				children:   childrenToArray(lux.children),
			})
		)
	);


	export function Context<M>(
		context: LuxContextAbstractInterface<M>,
	): LuxComponent<LuxContextProp<M>> {
		return ({ providing: value }, lux) => (
			new LuxContextNode({
				directives: lux.directives,
				children:   childrenToArray(lux.children),
				context:    {
					push:  context.push,
					pop:   context.pop,
					value: value,
				},
			})
		)
	}
}


export namespace JSX {
	export type Element                  = LuxNodeInterface;
	export type ElementChildrenAttribute = LuxChildrenProp;
	export type ElementType              = LuxElementType;
	export type IntrinsicAttributes      = LuxDirectivesLike;
	export type IntrinsicElements        = LuxIntrinsicElementsInternal;
}

// #endregion



// #region Classes
// ===============

type LuxClassesLike = (
	| Undefullean
	| string
	| Record<string, unknown>
	| Iterable<LuxClassesLike>
);

type LuxClassesIntermediate = string[];


function classesFromObject(
	source: Record<string, unknown>,
): LuxClassesIntermediate {
	return (
		Object.entries(source)
		.filter(([, value]) => Boolean(value))
		.map(([key, ]) => key)
	);
}


function classesFromString(source: string): LuxClassesIntermediate {
	return source.trim().split(/\s+/);
}


function classesFrom(source: LuxClassesLike): LuxClassesIntermediate {
	return (
		( source == null               ? []
		: typeof source === "boolean"  ? []
		: typeof source === "string"   ? classesFromString(source)
		: !(Symbol.iterator in source) ? classesFromObject(source)
		: [...source].flat(Infinity).flatMap(classesFrom) )
	);
}


function classesToString(
	classes: LuxClassesIntermediate,
): string | undefined {
	const trimmedClasses = (
		classes.map(it => it.trim()).filter(it => it !== "")
	);
	return (
		trimmedClasses.length === 0
		? undefined
		: [...new Set(trimmedClasses)].toSorted().join(" ")
	);
}

// #endregion



// #region Annotation
// ==================

type LuxAnnotationSigil = "~" | "=" | "|" | "<" | ">" | "$" | "/";

type LuxAnnotationLike = (
	| Undefullean
	| string
	| Iterable<LuxAnnotationLike>
);

type LuxAnnotationIntermediate = string[];

type LuxDesigiledAnnotation = {
	annotation: string;
	metadata:   Partial<LuxNodeMetadata>;
};

type LuxParsedAnnotation = {
	id?:      Nullish<string>;
	classes:  string[];
	metadata: Partial<LuxNodeMetadata>;
};


const $sigilMeanings = {
	"~": { layout: "inline" },
	"=": { layout: "inline-block" },
	"|": { layout: "block" },
	"<": { left: true },
	">": { right: true },
	"$": { newline: true },
	"/": { void: true },
} as const satisfies Record<LuxAnnotationSigil, Partial<LuxNodeMetadata>>;


function annotationFrom(
	source: LuxAnnotationLike,
): LuxAnnotationIntermediate {
	return (
		( source == null              ? []
		: typeof source === "boolean" ? [".&"]
		: typeof source === "string"  ? [source]
		: [...source].flat(Infinity).flatMap(annotationFrom) )
	);
}


function desigilAnnotation(annotation: string): LuxDesigiledAnnotation {
	return (
		Object.entries($sigilMeanings)
		.reduce<LuxDesigiledAnnotation>((state, [sigil, meaning]) => {
			const { annotation, metadata } = state;
			return (
				( annotation.startsWith(sigil)
				? {
					annotation: deprefix(sigil, annotation),
					metadata:   { ...metadata, ...meaning },
				}
				: annotation.endsWith(sigil)
				? {
					annotation: desuffix(sigil, annotation),
					metadata:   { ...metadata, ...meaning },
				}
				: state )
			);
		}, {
			annotation: annotation,
			metadata:   {},
		})
	);
}


function parseAnnotationSegments(
	annotation: string,
): Promise<Omit<LuxParsedAnnotation, "metadata">> {
	if (annotation === "") {
		return Ok({
			id:      undefined,
			classes: [],
		});
	} else {
		const segments = annotation.split(/(?<!^)(?=[#.])/);
		return promiseReduce<string, Omit<LuxParsedAnnotation, "metadata">>(
			segments,
			(state, segment) => {
				const { id, classes } = state;
				return segment.startsWith("#") ? (
					id != null ? (
						LuxError.multipleIds({
							annotation: annotation,
							ids:        segments.filter(it => (
								it.startsWith("#")
							)),
						})
					) : (
						Ok({
							...state,
							id: demptyOr("&", deprefix("#", segment)),
						})
					)
				) : (
					Ok({
						...state,
						classes: [
							...classes,
							demptyOr("&", deprefix(".", segment)),
						],
					})
				)
			},
			Ok({
				id:      undefined,
				classes: [],
			}),
		);
	}
}


async function parseAnnotationSingle(
	annotation: string,
): Promise<LuxParsedAnnotation> {
	const {
		annotation: desigiledAnnotation,
		metadata:   metadata,
	} = desigilAnnotation(annotation);
	return {
		...await parseAnnotationSegments(desigiledAnnotation),
		metadata,
	};
}


function parseAnnotation(
	source: LuxAnnotationLike,
): Promise<LuxParsedAnnotation> {
	return promiseReduce<string, LuxParsedAnnotation>(
		annotationFrom(source),
		async (state, it) => {
			const next = await parseAnnotationSingle(it);
			return {
				id:       state.id             ?? next.id,
				classes:  [...state.classes,   ...next.classes],
				metadata: { ...state.metadata, ...next.metadata },
			};
		},
		Ok({
			id:       undefined,
			classes:  [],
			metadata: {},
		}),
	);
}

// #endregion



// #region Directives
// ==================

type LuxDirectivesKeys = "_" | "class:list";

type LuxFullDirectives = AssertExtends<AllKeysFrom<LuxDirectivesKeys>, {
	"_":          LuxAnnotationLike,
	"class:list": LuxClassesLike,
}>;

export type LuxDirectives = Undepartial<LuxFullDirectives>;
type LuxDirectivesLike    = Nullish<LuxDirectives>;

type LuxDirectivesAndChildren = Merge<LuxDirectives, LuxMaybeChildrenProp>;

type LuxUnpackedDirectives = LuxParsedAnnotation;

type LuxDirectivesAddedTo<
	P extends Props = Props,
> = P & LuxDirectivesLike;

type LuxDirectivesRemovedFrom<
	P extends Props = Props,
> = Omit<P, LuxDirectivesKeys>;


function cleanseDirectives<P extends Props>(
	props: LuxDirectivesAddedTo<P>,
): LuxPureProps<P> {
	const {
		"_":          _,
		"class:list": classList,
		...rest
	} = props;
	return rest;
}


function isolateDirectives(
	directives: LuxDirectivesLike,
): LuxDirectives {
	return {
		"_":          directives?.["_"],
		"class:list": directives?.["class:list"],
	};
}


async function unpackDirectives(
	directives: LuxDirectivesLike,
): Promise<LuxUnpackedDirectives> {
	const rawAnnotation = directives?.["_"];
	const rawClasses    = directives?.["class:list"];
	const annotation = await parseAnnotation(rawAnnotation);
	const classes    = classesFrom([
		...annotation.classes,
		...classesFrom(rawClasses),
	]);
	return {
		id:       annotation.id,
		classes:  classes,
		metadata: annotation.metadata,
	}
}


async function resolveName({
	name,
	parentChain,
	tag,
}: {
	name:        string;
	parentChain: string[];
	tag:         string;
}): Promise<string> {
	const replacements = await promiseReduce<string, Record<string, string>>(
		name.matchAll(/&\+*/g).map(it => it[0]),
		(state, match) => {
			const index      = match.length - 1;
			const parentNode = parentChain[index];
			return parentNode == null ? (
				LuxError.notEnoughParents({
					name:           name,
					parentChain:    parentChain,
					requiredLength: index + 1,
					tag:            tag,
				})
			) : (
				Ok({ ...state, [match]: toKebabCase(parentNode) })
			)
		},
		Ok({}),
	);
	const resolvedName = name.replace(/&\+*/g, match => (
		replacements[match] ?? ""
	));
	return (
		( invalidIdOrClass(resolvedName) && name !== ""
		? LuxError.invalidResolvedName({
			name,
			parentChain,
			replacements,
			resolvedName,
			tag,
		})
		: resolvedName )
	);
}


async function resolveDirectives({
	props,
	metadata,
	directives,
	parentChain,
	tag,
}: {
	props:       Props;
	metadata:    LuxNodeMetadata;
	directives:  LuxDirectivesLike;
	parentChain: string[];
	tag:         string;
}): Promise<{
	props:    Props & Undepartial<{ id: string, class: string }>,
	metadata: LuxNodeMetadata,
}> {
	const propsId    = "id"    in props ? props["id"]    : undefined;
	const propsClass = "class" in props ? props["class"] : undefined;
	const {
		id:       directivesId,
		classes:  directivesClasses,
		metadata: directivesMetadata,
	} = await unpackDirectives(directives);
	const resolveId = () => (
		( directivesId == null
		? Ok(undefined)
		: resolveName({ name: directivesId, parentChain, tag }) )
	);
	const resolveClasses = async () => (
		classesToString(await Promise.all(
			directivesClasses.map(it => (
				resolveName({ name: it, parentChain, tag })
			))
		))
	);
	return {
		metadata: { ...metadata, ...directivesMetadata },
		props:    {
			...props,
			"id":    propsId?.toString()    ?? await resolveId(),
			"class": propsClass?.toString() ?? await resolveClasses(),
		},
	};
}

// #endregion



// #region Children
// ================

type LuxChildrenKeys = "$$";

type LuxChildrenOfShape<
	C extends LuxRenderable = LuxRenderable,
> = undefined | C | C[];

type LuxChildren = LuxChildrenOfShape<LuxRenderable>;

type LuxChildrenPropOfShape<
	C extends LuxRenderable = LuxRenderable,
> = Record<LuxChildrenKeys, LuxChildrenOfShape<C>>;

type LuxChildrenProp = LuxChildrenPropOfShape<LuxRenderable>;

type LuxMaybeChildrenProp = Partial<LuxChildrenProp>;

type LuxChildrenAddedTo<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = P & Partial<LuxChildrenPropOfShape<C>>;

type LuxChildrenRemovedFrom<P extends Props = Props> = Omit<P, LuxChildrenKeys>;

type LuxChildrenAfter<
	T extends unknown[],
	C extends LuxRenderable = LuxRenderable,
> = [
	...T,
	...LuxChildrenOfShape<C>[],
];


export function childIsEmpty(it: LuxRenderable): boolean {
	return it == null || typeof it === "boolean" || it === "";
}


export function childIsDempty(it: LuxRenderable): boolean {
	return !childIsEmpty(it);
}


export function childIsPrimitive(it: LuxRenderable): boolean {
	return (
		childIsEmpty(it) ||
		["string", "number"].includes(typeof it)
	);
}


export function childIsDprimitive(it: LuxRenderable): boolean {
	return !childIsDprimitive(it);
}


export function childrenAllEmpty(children: LuxChildren): boolean {
	return childrenToArray(children).every(childIsEmpty);
}


export function childrenAllPrimitive(children: LuxChildren): boolean {
	return childrenToArray(children).every(childIsPrimitive);
}


export function childrenToArray<C extends LuxRenderable>(
	children: LuxChildrenOfShape<C>,
): C[] {
	return (
		( Array.isArray(children) ? children
		: children != null        ? [children]
		: [] )
	);
}


export function demptyChildrenToArray<C extends LuxRenderable>(
	children: LuxChildrenOfShape<C>,
): C[] {
	return childrenToArray(children).filter(childIsDempty);
}


export function flatChildren<C extends LuxRenderable>(
	childrenren: LuxChildrenOfShape<C>[],
): C[] {
	return childrenren.reduce<C[]>((result, child) => (
		Array.isArray(child) ? [...result, ...child]
		: child != null      ? [...result, child]
		: result
	), []);
}


export function flatDemptyChildren<C extends LuxRenderable>(
	childrenren: LuxChildrenOfShape<C>[],
): C[] {
	return flatChildren(childrenren).filter(childIsDempty);
}


export function joinChildren<C extends LuxRenderable>(
	children: LuxChildrenOfShape<C>,
	joiner:   string = " ",
): string {
	return childrenToArray(children).join(joiner);
}

// #endregion



// #region Kernel
// ==============

class LuxComponentKernel<
	C extends LuxRenderable,
> implements LuxComponentKernelInterface<C> {
	readonly __id:       symbol;
	readonly directives: LuxDirectivesLike;
	readonly children:   LuxChildrenOfShape<C>;

	constructor({
		__id,
		directives,
		children,
	}: PartialExcept<LuxComponentKernelInterface<C>, "__id">) {
		this.__id       = __id;
		this.directives = directives;
		this.children   = children;
	}


	blanked: FunctionOf<[], LuxComponentKernel<C>>
	= function(this: LuxComponentKernel<C>) { return blanked(this); }


	withAnnotation: FunctionOf<[LuxAnnotationLike], LuxComponentKernel<C>>
	= newAnnotation => withAnnotation(this, newAnnotation);


	withAnnotationReplacedBy: FunctionOf<[LuxAnnotationLike], LuxComponentKernel<C>>
	= newAnnotation => withAnnotationReplacedBy(this, newAnnotation);
}


export function blanked<C extends LuxRenderable>(
	lux: LuxComponentKernelInterface<C>,
): LuxComponentKernel<C> {
	return new LuxComponentKernel({ __id: lux.__id });
}


export function withAnnotation<C extends LuxRenderable>(
	lux:           LuxComponentKernelInterface<C>,
	newAnnotation: LuxAnnotationLike,
): LuxComponentKernel<C> {
	const annotation = lux.directives?.["_"];
	return new LuxComponentKernel({
		...lux,
		directives: {
			...lux.directives,
			"_": [annotation, newAnnotation],
		},
	});
}


export function withAnnotationReplacedBy<C extends LuxRenderable>(
	lux:           LuxComponentKernelInterface<C>,
	newAnnotation: LuxAnnotationLike,
): LuxComponentKernel<C> {
	return new LuxComponentKernel({
		...lux,
		directives: {
			...lux.directives,
			"_": newAnnotation,
		},
	});
}

// #endregion



// #region Context
// ===============

type LuxContextPusher<M>   = (id: symbol, value: M) => void;
type LuxContextPopper      = (id: symbol)           => void;
type LuxContextPeeker<M>   = (id: symbol)           => Promise<M>;

type LuxContextAccessor<M> = (
	lux: Pick<LuxComponentKernelInterface, "__id">,
) => Promise<M>;

type LuxContextAbstractInterface<M> = {
	push: LuxContextPusher<M>;
	pop:  LuxContextPopper;
};

type LuxContextInterface<M> = Add<LuxContextAbstractInterface<M>, "value", M>;

type LuxContextProp<M> = {
	providing: M;
};

type LuxContextComponent<M> = LuxComponent<LuxContextProp<M>>;


export function createContext<M>(name?: string): {
	use:   LuxContextAccessor<M>;
	layer: LuxContextComponent<M>;
} {
	const context = new LuxContext<M>(name);
	return {
		use:   lux => context.peek(lux.__id),
		layer: LuxInnateComponents.Context(context),
	};
}


class LuxContext<M> implements LuxContextAbstractInterface<M> {
	#name:   string;
	#values: WeakMap<symbol, M[]>;

	constructor(name?: Nullish<string>) {
		this.#name   = name ?? "(anonymous)";
		this.#values = new WeakMap();
	}


	#getStack: (id: symbol) => M[] = id => {
		return this.#values.get(id) ?? [];
	}


	#setStack: (id: symbol, stack: M[]) => void = (id, stack) => {
		this.#values.set(id, stack);
	}


	peek: LuxContextPeeker<M> = async id => {
		const stack = this.#getStack(id);
		return stack[0] ?? LuxError.contextNotProvided({
			contextName: this.#name,
		});
	}


	pop: LuxContextPopper = id => {
		const stack = this.#getStack(id);
		if (stack.length === 0) {
			LuxParadox.asymmetricContexts();
		}
		const [, ...stackTail] = stack;
		this.#setStack(id, stackTail);
	}


	push: (id: symbol, value: M) => void = (id, value) => {
		this.#setStack(id, [value, ...this.#getStack(id)]);
	}
}

// #endregion



// #region Picoparser
// ==================

export type LuxPicoparserProps = Record<string, string>;

export type LuxPicoparserComponentRecord = (
	Record<string, LuxComponent<LuxPicoparserProps>>
);


async function picoparse(input: string): Promise<XmlDocument> {
	return parseXml(input, { ignoreUndefinedEntities: true });
}


function convertToLux(
	nodes:      XmlNode[],
	components: LuxPicoparserComponentRecord,
): Promise<LuxRenderable[]> {
	return Promise.all(nodes.map(async token => {
		if (token instanceof XmlElement) {
			const tag = components[token.name];
			return (
				( tag === undefined
				? luxError("invalid tag")
				: createElement(
					tag,
					token.attributes,
					...await convertToLux(token.children, components),
				) )
			);
		} else if (token instanceof XmlText) {
			return token.text;
		} else {
			return luxError("invalid kind of node");
		}
	}))
}


async function picoparseAndConvert({
	input,
	rootProps,
	components,
}: {
	input:      string,
	rootProps?: Nullish<string>,
	components: LuxPicoparserComponentRecord,
}): Promise<LuxRenderable> {
	const document = await picoparse(`<_ ${rootProps ?? ""}>${input}</_>`);
	const lux      = await convertToLux(document.children, {
		...components,
		"_": LuxInnateComponents.Fragment,
	});
	return lux[0];
}


export function picoparserFrom(
	components: LuxPicoparserComponentRecord,
): (
	input:      string,
	rootProps?: string,
) => Promise<LuxRenderable> {
	return function(input, rootProps) {
		return picoparseAndConvert({ input, components, rootProps });
	}
}

// #endregion



// #region Traverser
// =================

type LuxTraverserCallbackFrame<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = (
	| {
		at:    "text";
		when?: never;
		it:    string;
	}
	| {
		at:    "doctype";
		when?: never;
		it:    string | undefined;
	}
	| {
		at:    "fragment";
		when:  "before" | "amidst" | "after";
		it:    LuxFragmentNodeInner;
	}
	| {
		at:    "context";
		when:  "before" | "amidst" | "after";
		it:    Omit<LuxContextNodeInner<unknown>, "context">;
	}
	| {
		at:    "atomic";
		when:  "before" | "amidst" | "after";
		it:    LuxAtomicNodeInner;
	}
	| {
		at:    "virtual";
		when:  "before" | "after";
		it:    LuxVirtualNodeInner<P, C>;
	}
	| {
		at:    "start" | "end";
		when?: never;
		it?:   never;
	}
);

type LuxTraverserCallback = <
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
>(frame: LuxTraverserCallbackFrame<P, C>) => void | Promise<void>;


const $atText         = { at: "text" }                     as const;
const $atStart        = { at: "start" }                    as const;
const $atEnd          = { at: "end" }                      as const;
const $atDoctype      = { at: "doctype" }                  as const;
const $beforeFragment = { at: "fragment", when: "before" } as const;
const $amidstFragment = { at: "fragment", when: "amidst" } as const;
const $afterFragment  = { at: "fragment", when: "after"  } as const;
const $beforeContext  = { at: "context",  when: "before" } as const;
const $amidstContext  = { at: "context",  when: "amidst" } as const;
const $afterContext   = { at: "context",  when: "after"  } as const;
const $beforeAtomic   = { at: "atomic",   when: "before" } as const;
const $amidstAtomic   = { at: "atomic",   when: "amidst" } as const;
const $afterAtomic    = { at: "atomic",   when: "after"  } as const;
const $beforeVirtual  = { at: "virtual",  when: "before" } as const;
const $afterVirtual   = { at: "virtual",  when: "after"  } as const;


async function runVirtualNode<
	P extends Props,
	C extends LuxRenderable,
>(id: symbol, {
	tag,
	props,
	children,
	directives,
}: LuxVirtualNodeInner<P, C>): Promise<LuxRenderable> {
	const extendedProps = { ...props, $$: children };
	const lux = new LuxComponentKernel({
		__id:       id,
		children:   children,
		directives: isolateDirectives(directives),
	});
	return tag(extendedProps, lux);
}


export abstract class LuxTraverser<T> {
	abstract  readonly run:   LuxTraverserCallback;
	protected readonly id:    symbol;
	protected          error: unknown;
	protected          state: T;

	constructor(initialState: T) {
		this.id    = Symbol();
		this.error = undefined;
		this.state = initialState;
	}


	#doContextPush: <M>(
		context: LuxContextInterface<M>,
	) => void = context => {
		context.push(this.id, context.value);
	}


	#doContextPop: <M>(
		context: LuxContextInterface<M>,
	) => void = context => {
		context.pop(this.id);
	}


	#asyncDoRunCallback: <P extends Props, C extends LuxRenderable>(
		frame: LuxTraverserCallbackFrame<P, C>,
	) => Promise<void> = async frame => {
		await this.run(frame);
		return this.error === undefined ? undefined : Fail(this.error);
	}


	#asyncDoRunCallbackOnChildren: <P extends Props, C extends LuxRenderable>(
		frame: Extract<
			LuxTraverserCallbackFrame<P, C>,
			{ at: "fragment" | "context" | "atomic" }
		>,
	) => Promise<void> = async frame => {
		const it = frame.it;
		if (it.children) {
			const demptyChildren = it.children.filter(childIsDempty);
			for (const [index, entry] of demptyChildren.entries()) {
				if (index > 0) {
					await this.#asyncDoRunCallback(frame);
				}
				await this.#asyncDoNode(entry);
			}
		}
	}


	#asyncDoErrorOnAtomicFunction: AsyncAction<Function> = fn => (
		LuxError.functionOutsideVirtualChildren({ fn })
	);


	#asyncDoText: AsyncAction<Stringish> = text => (
		this.#asyncDoRunCallback({ ...$atText, it: String(text) })
	);


	#asyncDoDoctype: AsyncAction<LuxNodeInterface<"doctype">>
	= async ({ inner: { doctype: it } }) => {
		await this.#asyncDoRunCallback({ ...$atDoctype, it });
	}


	#asyncDoFragment: AsyncAction<LuxNodeInterface<"fragment">>
	= async ({ inner: it }) => {
		await this.#asyncDoRunCallback({ ...$beforeFragment, it });
		await this.#asyncDoRunCallbackOnChildren({ ...$amidstFragment, it });
		await this.#asyncDoRunCallback({ ...$afterFragment, it });
	}


	#asyncDoContext: AsyncAction<LuxNodeInterface<"context">>
	= ({ inner: resolve }) => resolve(async ({ context, ...it }) => {
		this.#doContextPush(context);
		await this.#asyncDoRunCallback({ ...$beforeContext, it });
		await this.#asyncDoRunCallbackOnChildren({ ...$amidstContext, it });
		await this.#asyncDoRunCallback({ ...$afterContext, it });
		this.#doContextPop(context);
	})


	#asyncDoAtomic: AsyncAction<LuxNodeInterface<"atomic">>
	= async ({ inner: it }) => {
		await this.#asyncDoRunCallback({ ...$beforeAtomic, it });
		await this.#asyncDoRunCallbackOnChildren({ ...$amidstAtomic, it });
		await this.#asyncDoRunCallback({ ...$afterAtomic, it });
	}


	#asyncDoVirtual: AsyncAction<LuxNodeInterface<"virtual">>
	= ({ inner: resolve }) => resolve(async it => {
		await this.#asyncDoRunCallback({ ...$beforeVirtual, it });
		await this.#asyncDoNode(await runVirtualNode(this.id, it));
		await this.#asyncDoRunCallback({ ...$afterVirtual, it });
	})


	#asyncDoNode: AsyncAction<LuxRenderable> = async it => {
		switch (true) {
			case it == null:              break;
			case typeof it === "boolean": break;
			case typeof it === "string":  await this.#asyncDoText(it); break;
			case typeof it === "number":  await this.#asyncDoText(it); break;
			case typeof it === "object":  {
				switch (it.type) {
					case "fragment": await this.#asyncDoFragment(it); break;
					case "context":  await this.#asyncDoContext(it);  break;
					case "atomic":   await this.#asyncDoAtomic(it);   break;
					case "virtual":  await this.#asyncDoVirtual(it);  break;
					case "doctype":  await this.#asyncDoDoctype(it);  break;
					default:         never(it);
				}
			} break;
			case typeof it === "function": {
				await this.#asyncDoErrorOnAtomicFunction(it);
			} break;
			default: never(it);
		}
	}


	traverse: (children: LuxChildren) => Promise<T> = async children => {
		await this.#asyncDoRunCallback($atStart);
		for (const node of childrenToArray(children)) {
			await this.#asyncDoNode(node);
		}
		await this.#asyncDoRunCallback($atEnd);
		return this.state;
	}
}

// #endregion



// #region Renderer
// ================

type LuxNodeLayout = (
	| "block"
	| "inline"
	| "inline-block"
	| "fragment"
	| "stacked"
);

type LuxNodeMetadata = {
	layout:  LuxNodeLayout;
	left:    boolean;
	right:   boolean;
	newline: boolean;
	void:    boolean;
};

type LuxLeafNodeInner = Merge<LuxNodeInnerCommonKeys, Undepartial<{
	tag:   LuxElementType;
	props: Nullish<Props>;
}>>;

type LuxResolvedNodeData = Merge<LuxLeafNodeInner, {
	tag:      string;
	metadata: LuxNodeMetadata;
}>;

type SyncActionOfLuxVirtualNodeInner = <
	P extends Props,
	C extends LuxRenderable,
>(it: LuxVirtualNodeInner<P, C>) => void;

// export declaration so it's not unüsed
export type AsyncActionOfLuxVirtualNodeInner = <
	P extends Props,
	C extends LuxRenderable,
>(it: LuxVirtualNodeInner<P, C>) => Promise<void>;

type LuxRendererPageRecord = Record<string, LuxComponent<{}, undefined>>;

type LuxRendererWriteFileCallback = (
	fileName:     string,
	fileContents: string,
) => Promise<void>;

type LuxRendererSettings = {
	allCapsDoctype:    boolean;
	finalNewline:      boolean;
	indentationString: string;
	indentHtmlTag:     boolean;
	newlineString:     string;
	trailingSlash:     "none" | "compact" | "comfortable" | "spacious";
};


const $whenToIndentChildren = {
	"block":        true,
	"inline":       false,
	"inline-block": true,
	"fragment":     false,
	"stacked":      false,
} as const satisfies Record<LuxNodeLayout, boolean>;

const $whenToNewlineAroundChildren = {
	"block":        true,
	"inline":       false,
	"inline-block": true,
	"fragment":     false,
	"stacked":      true,
} as const satisfies Record<LuxNodeLayout, boolean>;

const $whenToNewlineBetweenChildren = {
	"block":        true,
	"inline":       false,
	"inline-block": false,
	"fragment":     true,
	"stacked":      true,
} as const satisfies Record<LuxNodeLayout, boolean>;

const $defaultSettings = {
	allCapsDoctype:    false,
	finalNewline:      true,
	indentationString: "\t",
	indentHtmlTag:     true,
	newlineString:     "\n",
	trailingSlash:     "comfortable",
} as const satisfies LuxRendererSettings;

const $startingTagShapes = {
	none:        ["<tag>",   "<tag props>"],
	compact:     ["<tag/>",  "<tag props/>"],
	comfortable: ["<tag/>",  "<tag props />"],
	spacious:    ["<tag />", "<tag props />"],
} as const satisfies AllKeysFrom<LuxRendererSettings["trailingSlash"]>;


async function resolveNode({
	tag,
	props      = {},
	directives = {},
	children   = [],
	parentChain,
	settings,
}: Merge<Partial<LuxLeafNodeInner>, {
	parentChain: string[];
	settings:    LuxRendererSettings;
}>): Promise<LuxResolvedNodeData> {
	const stringTag     = stringifyTag(tag);
	const hasOnlyText   = childrenAllPrimitive(children);
	const defaultLayout = (
		( tag == null                               ? "fragment"
		: hasOnlyText                               ? "inline"
		: !settings.indentHtmlTag && tag === "html" ? "stacked"
		: "block" )
	);
	const defaultMetadata = {
		layout:  defaultLayout,
		left:    false,
		right:   false,
		newline: false,
		void:    false,
	} as const;
	const {
		props:    resolvedProps,
		metadata: resolvedMetadata,
	} = await resolveDirectives({
		directives:  directives,
		props:       props ?? {},
		metadata:    defaultMetadata,
		parentChain: parentChain.filter(it => it !== ""),
		tag:         stringTag,
	});
	return {
		tag:        stringTag,
		props:      resolvedProps,
		directives: directives,
		children:   children,
		metadata:   resolvedMetadata,
	};
}


function stringifyTag(tag: Nullish<LuxElementType>): string {
	return tag == null ? "" : typeof tag === "string" ? tag : tag.name;
}


function invalidIdOrClass(name: string): boolean {
	return !name.match(/^[\\0-9A-Za-z_-]+$/);
}


function checkId(id: string): Promise<string> {
	return invalidIdOrClass(id) ? LuxError.invalidId({ id }) : Ok(id);
}


function checkClasses(classes: string): Promise<string> {
	const splitClasses = classes.trim().split(/\s+/);
	const invalidClass = splitClasses.find(invalidIdOrClass);
	return (
		invalidClass == null
		? Ok(splitClasses.join(" "))
		: LuxError.invalidClassName({ className: invalidClass })
	);
}


function drawDoctypeTag({
	doctype,
	settings,
}: {
	doctype:   Nullish<string>,
	settings?: Partial<LuxRendererSettings>,
}): string {
	const zoDoctype = settings?.allCapsDoctype ? "DOCTYPE" : "doctype";
	return `<!${zoDoctype} ${doctype ?? "html"}>`;
}


function drawStyles(styles: object): string {
	return (
		Object.entries(styles)
		.toSorted(([a, ], [b, ]) => compare(a, b))
		.map(([key, value]) => `${toKebabCase(key)}: ${value};`)
		.join(" ")
	)
}


function drawPropValue({
	name,
	tag,
	value,
}: {
	name:  string,
	tag:   string,
	value: NonNullable<unknown>,
}): Promise<Nullish<string>> {
	return (
		( name === "style" && typeof value === "object" && !isEmptyRecord(value)
		? Ok(drawStyles(value))
		: name === "id" && typeof value === "string"
		? checkId(value)
		: name === "class" && typeof value === "string"
		? checkClasses(value)
		: (
			typeof value === "object"   ||
			typeof value === "function" ||
			typeof value === "symbol"
		)
		? LuxError.primitivePropWrongType({ name, tag, value })
		: Ok(String(value)) )
	);
}


async function drawProp({
	name,
	tag,
	value,
}: {
	name:  string,
	tag:   string,
	value: unknown,
}): Promise<string> {
	return (
		( value ==  null ? ""
		: value === true ? name
		: `${name}="${await drawPropValue({ name, tag, value })}"` )
	);
}


async function drawProps({
	tag,
	props,
}: {
	tag:    string,
	props?: Nullish<Props>,
}): Promise<string> {
	return props == null ? "" : (await Promise.all(
		Object.entries(props)
		.toSorted(([a, ], [b, ]) => (
			(  putFirst("id", a, b)
			|| putFirst("class", a, b)
			|| putThisBeforeThat("name", "content", a, b)
			|| compare(a, b) )
		))
		.map(([key, value]) => drawProp({ name: key, tag, value }))
	))
	.filter(it => it !== "")
	.join(" ");
}


async function drawStartingTag({
	tag,
	props,
	metadata,
	settings,
}: {
	tag:       string,
	props?:    Nullish<Props>,
	metadata?: Partial<LuxNodeMetadata>,
	settings?: Partial<LuxRendererSettings>,
}): Promise<string> {
	const drawnProps = await drawProps({ props, tag });
	return (
		$startingTagShapes
		[metadata?.void ? (settings?.trailingSlash ?? "comfortable") : "none"]
		[drawnProps === "" ? 0 : 1]
		.replace("tag", tag)
		.replace("props", drawnProps)
	);
}


function drawEndingTag({
	tag,
}: Pick<LuxResolvedNodeData, "tag">): string {
	return `</${tag}>`;
}


export function render(
	children:  LuxChildren,
	settings?: Partial<LuxRendererSettings>,
): Promise<string> {
	return new LuxRenderer(settings).traverse(children);
}


export async function renderSite(
	pages:    LuxRendererPageRecord,
	settings: Add<
		Partial<LuxRendererSettings>,
		"writeFile",
		LuxRendererWriteFileCallback
	>,
): Promise<void> {
	await Promise.all(Object.entries(pages).map(async ([fileName, page]) => {
		const node = createElement(page, null);
		const renderedPage = await render(node, settings);
		await settings.writeFile(`${fileName}.html`, renderedPage);
	}));
}


class LuxRenderer extends LuxTraverser<string> {
	readonly #settings: LuxRendererSettings;
	#indentation:       number;
	#parentChain:       string[];

	constructor(settings?: Partial<LuxRendererSettings>) {
		super("");
		this.#settings    = { ...$defaultSettings, ...settings };
		this.#indentation = 0;
		this.#parentChain = [];
	}


	#setParentChainToPush: <P extends Props, C extends LuxRenderable>(
		it: LuxAtomicNodeInner | LuxVirtualNodeInner<P, C>,
	) => void = ({ tag }) => {
		const stringTag = stringifyTag(tag);
		this.#parentChain = [stringTag, ...this.#parentChain];
	}


	#setParentChainToPop: () => void = () => {
		const [, ...parentChain] = this.#parentChain;
		this.#parentChain = parentChain;
	}


	#setIndentationToHigher: () => void = () => {
		this.#indentation++;
	}


	#setIndentationToLower: () => void = () => {
		this.#indentation = Math.max(0, this.#indentation - 1);
	}


	#setStateToWriteNewline: () => void = () => {
		this.state = (
			this.state.trimEnd() +
			this.#settings.newlineString +
			this.#settings.indentationString.repeat(this.#indentation)
		);
	}


	#setStateToWriteSpace: () => void = () => {
		this.state += " ";
	}


	#setStateToWriteText: SyncAction<Stringish> = text => {
		this.state += String(text);
	}


	#doAtEnd: SyncAction<void> = () => {
		if (this.#settings.finalNewline) {
			this.#setStateToWriteNewline();
		}
	}


	#doAtText: SyncAction<Stringish> = text => {
		this.#setStateToWriteText(text);
	}


	#doAtDoctype: SyncAction<string | undefined> = doctype => {
		this.#setStateToWriteText(drawDoctypeTag({
			doctype:  doctype,
			settings: this.#settings,
		}));
	}


	#doBeforeVirtual: SyncActionOfLuxVirtualNodeInner = it => {
		this.#setParentChainToPush(it);
	}


	#doAfterVirtual: SyncActionOfLuxVirtualNodeInner = () => {
		this.#setParentChainToPop();
	}


	#asyncDoBeforeLeaf: AsyncAction<LuxLeafNodeInner> = async it => {
		const resolvedNode = await resolveNode({
			...it,
			parentChain: this.#parentChain,
			settings:    this.#settings,
		});
		const {
			tag,
			children,
			metadata: { left, void: isVoid, layout },
		} = resolvedNode;
		if (left) {
			this.#setStateToWriteSpace();
		}
		if (tag) {
			const startingTag = await drawStartingTag({
				...resolvedNode,
				tag,
				settings: this.#settings,
			});
			this.#setStateToWriteText(startingTag);
		}
		if (children && children.length > 0) {
			if (isVoid) {
				return LuxError.childrenInVoid({
					tag,
					children,
				});
			}
			if ($whenToIndentChildren[layout]) {
				this.#setIndentationToHigher();
			}
			if ($whenToNewlineAroundChildren[layout]) {
				this.#setStateToWriteNewline();
			}
		}
	}


	#asyncDoAmidstLeaf: AsyncAction<LuxLeafNodeInner> = async it => {
		const { metadata: { layout } } = await resolveNode({
			...it,
			parentChain: this.#parentChain,
			settings:    this.#settings,
		});
		if ($whenToNewlineBetweenChildren[layout]) {
			this.#setStateToWriteNewline();
		}
	}


	#asyncDoAfterLeaf: AsyncAction<LuxLeafNodeInner> = async it => {
		const {
			tag,
			children,
			metadata: { right, void: isVoid, layout, newline },
		} = await resolveNode({
			...it,
			parentChain: this.#parentChain,
			settings:    this.#settings,
		});
		if (children && children.length > 0) {
			if ($whenToIndentChildren[layout]) {
				this.#setIndentationToLower();
			}
			if ($whenToNewlineAroundChildren[layout]) {
				this.#setStateToWriteNewline();
			}
		}
		if (tag && !isVoid) {
			this.#setStateToWriteText(drawEndingTag({ tag }));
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
			case "start":                        break;
			case "end":      this.#doAtEnd();    break;
			case "text":     this.#doAtText(it); break;
			case "fragment": {
				switch (when) {
					case "before": await this.#asyncDoBeforeLeaf(it); break;
					case "amidst": await this.#asyncDoAmidstLeaf(it); break;
					case "after":  await this.#asyncDoAfterLeaf(it);  break;
					default:       never(when);
				} break;
			}
			case "context": {
				switch (when) {
					case "amidst": await this.#asyncDoAmidstLeaf(it); break;
					default:                                          break;
				} break;
			}
			case "atomic": {
				switch (when) {
					case "before": await this.#asyncDoBeforeLeaf(it); break;
					case "amidst": await this.#asyncDoAmidstLeaf(it); break;
					case "after":  await this.#asyncDoAfterLeaf(it);  break;
					default:       never(when);
				} break;
			}
			case "virtual": {
				switch (when) {
					case "before": this.#doBeforeVirtual(it); break;
					case "after":  this.#doAfterVirtual(it);  break;
					default:       never(when);
				} break;
			}
			case "doctype": this.#doAtDoctype(it); break;
			default:        never(at);
		}
	}
}

// #endregion



// #region errors
// ==============

const $asymmetricContexts = (
	( "something is wrong with contexts internally - "
	+ "a context was popped more often than it was pushed." )
);

const $childrenInVoid = (
	( "children of length {{length}} were found in the void element "
	+ "{{tag}} (annotated with the `/` flag).\n"
	+ "the following children would have been rendered:\n"
	+ "<>\n"
	+ "{{children}}\n"
	+ "</>" )
);

const $contextNotProvided = (
	"using context `{{contextName}}` outside of provider"
);

const $functionOutsideVirtualChildren = (
	( "a function `{{fn}}` was found on the surface level of the node tree. "
	+ "functions are only allowed as children of custom components that "
	+ "consume them, and may not leak to the top level.\n"
	+ "source code of the function:\n"
	+ "```\n"
	+ "{{sourceCode}}\n"
	+ "```" )
);

const $invalidClassName = (
	"invalid class name `{{className}}` was found on an element"
);

const $invalidId = (
	"invalid ID `{{id}}` was found on an element"
);

const $invalidResolvedName = (
	( "invalid ID or class name `{{resolvedName}}` was found "
	+ "on the element {{tag}} after resolving placeholders "
	+ "(original string with placeholders was {{name}}; "
	+ "list of replacements detected was {{replacements}}; "
	+ "the parent chain was {{parentChain}})" )
);

const $multipleIds = (
	( "multiple IDs were found inside of "
	+ "annotation `{{annotation}}`: {{ids}}.\n"
	+ "an annotation may only have at most 1 ID" )
);

const $notEnoughParents = (
	( "parent chain too short in the element "
	+ "{{tag}} when resolving name `{{name}}`; "
	+ "required parent chain length {{requiredLength}}; "
	+ "found actual parent chain length {{length}}).\n"
	+ "the parent chain was {{parentChain}}" )
);

const $primitivePropWrongType = (
	( "attempt to print a primitive attribute of type '{{type}}' "
	+ "when rendering element {{tag}} "
	+ "(prop name was {{name}}, value was {{value}}). "
	+ "primitive attributes may not be objects or functions" )
);


function luxError(
	message?:      string,
	replacements?: Record<string, Stringish>,
): Promise<never> {
	return Fail(new LuxError(
		( message != null && replacements != null
		? format(message, replacements)
		: message )
	));
}


function luxParadox(
	message?:      string,
	replacements?: Record<string, Stringish>,
): never {
	throw new LuxParadox(
		( message != null && replacements != null
		? format(message, replacements)
		: message )
	);
}


class LuxError   extends Error {}
class LuxParadox extends Error {}


namespace LuxError {
	export const childrenInVoid = async ({
		tag,
		children,
	}: {
		tag:      string,
		children: LuxRenderable[],
	}) => luxError($childrenInVoid, {
		children: await render(children),
		length:   children.length,
		tag:      await drawStartingTag({ tag, metadata: { void: true } }),
	});


	export const contextNotProvided = (frame: {
		contextName: string;
	}) => luxError($contextNotProvided, frame);


	export const functionOutsideVirtualChildren = ({
		fn,
	}: {
		fn: Function;
	}) => luxError($functionOutsideVirtualChildren, {
		fn:         displayFunction(fn),
		sourceCode: fn.toString(),
	});


	export const invalidId = (frame: {
		id: string;
	}) => luxError($invalidId, frame);


	export const invalidClassName = (frame: {
		className: string;
	}) => luxError($invalidClassName, frame);


	export const invalidResolvedName = ({
		name,
		parentChain,
		replacements,
		resolvedName,
		tag,
	}: {
		name:         string;
		parentChain:  string[];
		replacements: Record<string, string>;
		resolvedName: string;
		tag:          string;
	}) => luxError($invalidResolvedName, {
		name:         name,
		parentChain:  displayArray(parentChain),
		resolvedName: resolvedName,
		replacements: displayRecord(replacements),
		tag:          tag,
	});


	export const multipleIds = ({
		annotation,
		ids,
	}: {
		annotation: string;
		ids:        string[];
	}) => luxError($multipleIds, {
		annotation: annotation,
		ids:        displayArray(ids),
	});


	export const notEnoughParents = async ({
		name,
		parentChain,
		requiredLength,
		tag,
	}: {
		name:           string;
		parentChain:    string[];
		requiredLength: number;
		tag:            string;
	}) => luxError($notEnoughParents, {
		length:         parentChain.length,
		name:           name,
		parentChain:    displayArray(parentChain),
		requiredLength: requiredLength,
		tag:            await drawStartingTag({ tag }),
	});


	export const primitivePropWrongType = ({
		name,
		tag,
		value,
	}: {
		name:  string,
		tag:   string,
		value: unknown,
	}) => luxError($primitivePropWrongType, {
		name:  name,
		tag:   tag,
		type:  typeof value,
		value: display(value),
	});
}


namespace LuxParadox {
	export const asymmetricContexts = () => luxParadox($asymmetricContexts);
}

// #endregion
