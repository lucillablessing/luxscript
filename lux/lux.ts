import { type AllKeysFrom,
         type AllKeysOf,
         type AnyFunction,
         type AnyObject,
         type AssertExtends,
         type ExtractWhereKeyIs,
         type FunctionOf,
         type Ignore,
         type Nullish,
         type ReplaceParameter,
         type Spread,
         type Tail,
         type Undepartial,
         type UnionDiscriminatedBy,
         unreachable }                     from "./helpers/types.ts";
import { Fail, Ok, cached, panic, typeOf } from "./helpers/misc.ts";
import * as Compare                        from "./helpers/compare.ts";
import * as Display                        from "./helpers/display.ts";
import * as Html                           from "./helpers/html.ts";
import * as Iterable                       from "./helpers/iterable.ts";
import * as List                           from "./helpers/list.ts";
import * as Record                         from "./helpers/record.ts";
import * as Schema                         from "./helpers/schema.ts";
import * as Text                           from "./helpers/text.ts";



/*╶───────────────────────────────────────────╴*\
│                                               │
│        %%%%%    %%%%    %%%%%    %%%%%%       │
│       %%       %%  %%   %%  %%   %%           │
│       %%       %%  %%   %%%%%    %%%%%        │
│       %%       %%  %%   %%  %%   %%           │
│        %%%%%    %%%%    %%  %%   %%%%%%       │
│                                               │
\*╶───────────────────────────────────────────╴*/



/**
 * This interface, empty by default, can be extended to provide custom typings
 * for HTML elements, by providing HTML tag names as string keys of the
 * interface and matching types that their attribute objects must always
 * extend. This will then be enforced by the TypeScript type checker in your
 * project.
 *
 * To provide custom element typings, take the interface with tag names and
 * corresponding attribute object types, wrap it in
 * {@link LuxDeclareIntrinsicElements|Lux.DeclareIntrinsicElements}, and
 * declare that this interface `extends` that, as follows:
 * ```ts
 * declare module "@lux/luxscript" {
 *   interface IntrinsicElements extends Lux.DeclareIntrinsicElements<YourInterfaceHere> {}
 * }
 * ```
 *
 * {@link LuxDeclareIntrinsicElements|Lux.DeclareIntrinsicElements} also
 * accepts a second argument for custom global attributes, and you can extend
 * the interface even more by adding custom HTML tag names with corresponding
 * attribute objects between the curly braces after the `extends` declaration.
 * For more details, see the corresponding chapter in the tutorial.
 *
 * When empty, this interface indicates that all tag names are valid and all
 * attributes are valid regardless of type.
 *
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/16-adding-html-element-typings.md|tutorial: adding HTML element typings}
 */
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

/**
 * Type of valid tag names, i.e. strings accepted as the first argument
 * to {@link createElement}.
 *
 * If no custom HTML typings are defined, this type is equal to `string`.
 */
export type TagName = Extract<keyof LuxIntrinsicElementsInternal, string>;

/**
 * Base type of every ‘prop object’/‘attribute object’-like type.
 * Every type in such a role must extend this.
 */
export type Props = object;

/**
 * Most general type of props or attributes.
 * The default type of attributes for every HTML element, if custom HTML
 * element typings aren't provided.
 */
export type AnyProps = AnyObject;

/**
 * Retrieve the attributes of the (string) tag name `T` and optionally add
 * additional attributes from the optional second type argument `P`.
 *
 * If no custom HTML typings are defined, the attributes of any (string)
 * tag are {@link AnyProps}.
 *
 * This type doesn't work to retrieve the props of a function component.
 */
export type PropsOf<
	T extends TagName,
	P extends Props = Props,
> = LuxIntrinsicElementsInternal[T] & LuxPureProps<P>;

/**
 * Remove directives and the special `$$` prop from the prop object, `P`.
 */
export type LuxPureProps<
	P extends Props = Props,
> = LuxDirectivesRemovedFrom<LuxChildrenRemovedFrom<P>>;

type LuxEnrichedProps<
	P extends Props = Props,
> = P & LuxDirectivesAndChildren;

/**
 * Wrap a custom interface of HTML element typings in this type, and
 * optionally supply a second argument of custom global attributes, to
 * define custom HTML element typings. For details, see the
 * {@link LuxIntrinsicElements|Lux.IntrinsicElements} interface and the
 * relevant chapter in the tutorial.
 *
 * @see {@link LuxIntrinsicElements|Lux.IntrinsicElements}
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/16-adding-html-element-typings.md|tutorial: adding HTML element typings}
 */
export type LuxDeclareIntrinsicElements<
	E extends Record<string, AnyObject>,
	G extends Record<string, unknown> = {},
> = {
	[T in keyof E]: LuxEnrichedProps<Undepartial<E[T] & G>>;
};

/**
 * Retrieve the type of the attribute `K` on the (string) tag name `T`.
 *
 * If no custom HTML typings are defined, this type is always equal to
 * `unknown`.
 *
 * This type doesn't work to retrieve a prop of a function component.
 */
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

/**
 * Tuple type of the arguments to a {@link LuxComponent|Lux.Component}.
 * This consists of a props object in the first position and a
 * {@link LuxComponentKernelInterface|Lux.Kernel} (“`lux` argument”) in the
 * second.
 *
 * This type takes two type arguments: one for the type of props (`P`), and
 * one for the type of children (`C`).
 *
 * Prefer to use the {@link LuxComponent|Lux.Component} type directly to
 * type-annotate components, as follows:
 * ```ts
 * const MyComponent: Lux.Component = () => { return null; };
 * ```
 * Use this type in conjunction with {@link LuxComponentIn|Lux.ComponentIn}
 * only if the component is generic in a way that can't be expressed with the
 * {@link LuxComponent|Lux.Component} type alone.
 */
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

/**
 * Type of things a {@link LuxComponent|Lux.Component} may return.
 *
 * This includes all {@link LuxRenderable|Lux.Renderable}s and Promises that
 * resolve to them (which covers JSX expressions, strings, and `null`, among
 * other things), but excluding `undefined` and `Promise<undefined>`. This is
 * to prevent the mistake of defining a function component with an arrow
 * function with curly braces and trying to implicitly return something from
 * it. If you really want to return nothing, return `null` instead of
 * `undefined`.
 *
 * Prefer to use the {@link LuxComponent|Lux.Component} type directly to
 * type-annotate components, as follows:
 * ```ts
 * const MyComponent: Lux.Component = () => { return null; };
 * ```
 * Use this type in conjunction with {@link LuxComponentIn|Lux.ComponentIn}
 * only if the component is generic in a way that can't be expressed with the
 * {@link LuxComponent|Lux.Component} type alone.
 */
export type LuxComponentOut = Exclude<
	LuxRenderable | Promise<Exclude<LuxRenderable, undefined>>,
	undefined
>;

/**
 * A luxscript function component: a function that accepts props of type `P`
 * as its first argument and a {@link LuxComponentKernelInterface|Lux.Kernel}
 * (“the `lux` argument”) as its second argument, and returns something to
 * render (specifically, a {@link LuxComponentOut|Lux.ComponentOut}).
 *
 * This type takes two type arguments: one for the type of props (`P`), and
 * one for the type of children (`C`).
 *
 * @alias Lux.Layout
 * @alias Lux.Page
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/01-the-basics.md|tutorial: the basics}
 */
export type LuxComponent<
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = FunctionOf<LuxComponentIn<P, C>, LuxComponentOut>;

/**
 * Type that facilitates construction of “augmented HTML element” components
 * that essentially just wrap an HTML element with some modifications. It
 * inherits all existing attributes of the HTML element in addition to any
 * new props it takes. Other than that, it's essentially just an ordinary
 * {@link LuxComponent|Lux.Component}.
 */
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

/**
 * Type of a (resolved) luxscript node. JSX expressions themselves are not of
 * this type, but rather a Promise that resolves to it.
 *
 * Values of this type can be supplied to functions from the `Node` namespace
 * ({@link getTag|Node.tag} and similar) to retrieve the node's properties.
 */
export type LuxNodeInterface<
	K extends LuxNodeKind = LuxNodeKind,
> = {
	[L in LuxNodeKind]: {
		type:  L;
		inner: LuxNodeInner<L>;
	};
}[K];

/**
 * Base type for defining what can be passed as children to JSX nodes.
 * This is not the type of *anything* that can go in the children slot;
 * for that, see {@link LuxAsyncChildren|Lux.ChildrenType}.
 */
export type LuxRenderable = (
	| undefined
	| null
	| boolean
	| string
	| number
	| bigint
	| AnyFunction
	| LuxNodeInterface
);

/**
 * The typing namespace that TypeScript uses to typecheck luxscript JSX.
 */
export namespace JSX {
	/**
	 * The return type of function components must be assignable to this.
	 */
	export type Element                     = LuxComponentOut;
	/**
	 * **Not used by luxscript**: the name of a property on class components
	 * considered to be the props object. luxscript doesn't support
	 * class components, only function components.
	 */
	export type ElementAttributesProperty   = never;
	/**
	 * The name and type of the special prop that contains children.
	 * The preferred method of accessing the children in luxscript is via the
	 * `children` property on the *second* argument to a component, the
	 * {@link LuxComponentKernelInterface|Lux.Kernel} argument (“`lux`
	 * argument”). This special prop is provided for compatibility with
	 * TypeScript's assumptions.
	 */
	export type ElementChildrenAttribute    = LuxChildrenProp;
	/**
	 * **Not used by luxscript**: the type that instances of class components
	 * must be assignable to. luxscript doesn't support class components, only
	 * function components.
	 */
	export type ElementClass                = never;
	/**
	 * The first argument (“tag argument”) to the JSX element factory
	 * ({@link createElement}) must be assignable to this.
	 */
	export type ElementType                 = LuxElementType;
	/**
	 * These key-value pairs are not available as props in function components,
	 * and are instead processed by luxscript itself. In luxscript, these are
	 * precisely the directives.
	 */
	export type IntrinsicAttributes         = LuxDirectivesLike;
	/**
	 * **Not used by luxscript**: the type of key-value pairs that aren't
	 * available as props in class components. luxscript doesn't support class
	 * components, only function components.
	 */
	export type IntrinsicClassAttributes<T> = Ignore<T, never>;
	/**
	 * The type of allowed HTML tag names and corresponding attribute types.
	 * This is a catch-all interface by default, but a custom, more specific, one
	 * can be provided if needed. See the
	 * {@link LuxIntrinsicElements|Lux.IntrinsicElements} interface for details.
	 */
	export type IntrinsicElements           = LuxIntrinsicElementsInternal;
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
	| LuxFactoryInputsFrom<"", LuxNullishDirectivesAnd<object>, C>
	| LuxFactoryInputsFrom<LuxSpecialKey, LuxNullishDirectivesAnd<object>, C>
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
		) : tag[$key] === $fragmentKey ? (
			new LuxFragmentNode({
				directives: directives,
				children:   children,
			})
		) : tag[$key] === $doctypeKey ? (
			children.length === 0 ? (
				new LuxDoctypeNode({
					doctype: tag[$with],
				})
			) : (
				Fail(LuxError.childrenInDoctype({
					"shallowChildren": drawChildrenShallowly(...children),
				}))
			)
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
	AnyFunction,
	LuxFactoryInputs<P, C>
>): Promise<LuxNodeInterface> {
	const alsoInputs: (
		| LuxFactoryVirtualInputsNullProps<C>
		| LuxFactoryVirtualInputsOpaqueProps<P, C>
	) = inputs;
	const [, props, ...childrenren] = inputs;
	const [tag, alsoProps]          = alsoInputs;
	const directives = isolateDirectives(props);
	const children   = await demptyChildrenToAwaitedArray(childrenren);
	return (
		// these comparisons have to be done this way so that
		// TypeScript can properly infer types.
		// props and alsoProps are referentially equal, so one is null
		// iff the other is, but TypeScript doesn't know that.
		props == null && alsoProps == null ? (
			new LuxVirtualNode({
				tag:        tag,
				directives: directives,
				children:   children,
				props:      {},
			})
		) :
		props == null || alsoProps == null ? (
			/* node:coverage disable */
			panic(LuxParadox.createElementNullProps())
			/* node:coverage enable */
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


/**
 * luxscript's JSX node factory.
 * JSX expressions transpile to calls to this function.
 * In non-JSX code, most commonly imported and used as `$`.
 *
 * @param tag String tag name or function component.
 * @param props Props/attributes object or null.
 * @param ...children Children of the node.
 * @returns A Promise that resolves to a JSX node.
 * @alias $
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/12-using-luxscript-without-jsx.md|tutorial: using luxscript without JSX}
 */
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



/*╶───────────────────────────────────────────╴*\
│                                               │
│       %%  %%    %%%%    %%%%%    %%%%%%       │
│       %%% %%   %%  %%   %%  %%   %%           │
│       %%%%%%   %%  %%   %%  %%   %%%%%        │
│       %% %%%   %%  %%   %%  %%   %%           │
│       %%  %%    %%%%    %%%%%    %%%%%%       │
│                                               │
\*╶───────────────────────────────────────────╴*/



export function getTag(node: LuxNodeInterface): string | AnyFunction {
	return (
		node.type === "atomic"  ? node.inner.tag :
		node.type === "virtual" ? node.inner<AnyFunction>(it => it.tag) :
		""
	);
}


export function getTagName(node: LuxNodeInterface): string {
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


/**
 * Wrap an anonymous function in this function before assigning it to a
 * variable to prevent it from being given a `.name` property.
 *
 * @param fn Function to prevent from becoming named.
 * @returns The same function.
 */
export function anonymous<F extends AnyFunction>(fn: F): F {
	return fn;
}


function rawHtml(string: string): LuxRawHtmlNode {
	return new LuxRawHtmlNode({ content: string });
}


/**
 * Inject raw HTML into the luxscript node tree.
 *
 * This function accepts an anonymous function, which itself accepts one
 * argument `html`, a function that accepts strings and returns a wrapped
 * version of them that don't get HTML escaped. It returns whatever the
 * inner anonymous function returned.
 *
 * @param block The anonymous function within which you can use raw HTML.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/09-injecting-raw-html.md|tutorial: injecting raw HTML}
 */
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
				name:       getTagName(node),
				props:      props,
				children:   children,
				directives: isolateDirectives(directives),
			});
			const result = await tag(extendedProps, lux);
			return (
				result === undefined ?
				Fail(LuxError.componentReturnedUndefined({
					"tag": getTagName(node),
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
	readonly inner: LuxRawHtmlNodeInnerInterface;

	constructor(inner: LuxRawHtmlNode["inner"]) {
		this.inner = inner;
	}
}


export class LuxDoctypeNode implements LuxNodeInterface<"doctype"> {
	readonly type = "doctype";
	readonly inner: LuxDoctypeNodeInnerInterface;

	constructor(inner: LuxDoctypeNode["inner"]) {
		this.inner = inner;
	}
}


export class LuxCommentNode implements LuxNodeInterface<"comment"> {
	readonly type = "comment";
	readonly inner: LuxCommentNodeInnerInterface;

	constructor(inner: LuxCommentNode["inner"]) {
		this.inner = inner;
	}
}


export class LuxFragmentNode implements LuxNodeInterface<"fragment"> {
	readonly type = "fragment";
	readonly inner: LuxFragmentNodeInnerInterface;

	constructor(inner: LuxFragmentNode["inner"]) {
		this.inner = inner;
	}
}


export class LuxContextNode implements LuxNodeInterface<"context"> {
	readonly type = "context";
	readonly inner: LuxContextNodeInnerInterface;

	constructor(inner: LuxContextNode["inner"]) {
		this.inner = inner;
	}
}


export class LuxAtomicNode implements LuxNodeInterface<"atomic"> {
	readonly type = "atomic";
	readonly inner: LuxAtomicNodeInnerInterface;

	constructor(inner: LuxAtomicNode["inner"]) {
		this.inner = inner;
	}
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



const AnnotationSigils = [
	"~",
	"=",
	"|",
	"^",
	"<",
	">",
	"{",
	"}",
	"$",
] as const;

const AnnotationPlaceholderCharacters = ["&", "*", "+"] as const;

const AnnotationBannedCharacters = [
	...AnnotationSigils,
	...AnnotationPlaceholderCharacters,
] as const;

type LuxAnnotationSigils = (typeof AnnotationSigils)[number];

/**
 * Type of values that can be interpreted as an annotation (values for the
 * `_` directive). They include nullish values, strings, and (possibly nested)
 * iterables of the above.
 *
 * This type is known as `Lux.AnnotationType` for consistency with
 * {@link LuxDirectivesLike|Lux.DirectivesType}.
 */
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
	"^": { "spacedAttributes": true },
	"<": { "outerLeft": true },
	">": { "outerRight": true },
	"{": { "innerLeft": true },
	"}": { "innerRight": true },
	"$": { "newline": true },
} satisfies AllKeysFrom<LuxAnnotationSigils, Partial<LuxNodeMetadata>>;

const AnnotationSegmentBorderRegex = /(?<!^)(?=[#.])/;


async function annotationFrom({
	source,
	tag,
}: {
	"source": LuxAnnotationLike;
	"tag":    string;
}): Promise<LuxAnnotationIntermediate> {
	return (
		source == null             ? [] :
		source === false           ? [] :
		source === true            ? [".&"] :
		typeof source === "string" ? source.trim().split(/\s+/) :
		typeof source === "object" ? (
			Symbol.iterator in source ?
			(await Promise.all(
				[...source].map(it => annotationFrom({
					"source": it,
					"tag":    tag,
				}))
			)).flat() :
			Fail(LuxError.annotationWrongType({
				"tag":   tag,
				"type":  typeOf(source),
				"value": unreachable(source),
			}))
		) :
		Fail(LuxError.annotationWrongType({
			"tag":   tag,
			"type":  typeOf(source),
			"value": unreachable(source),
		}))
	);
}


function desigilAnnotation(parameters: {
	"annotation": string;
	"metadata"?:  Partial<LuxNodeMetadata>;
}): LuxDesigiledAnnotation {
	const { annotation, metadata } = parameters;
	if (annotation === "") {
		return parameters;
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
			parameters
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
			annotation.split(new RegExp(AnnotationSegmentBorderRegex, "g")),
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


async function parseAnnotation(parameters: {
	"source": LuxAnnotationLike;
	"tag":    string;
}): Promise<LuxParsedAnnotation> {
	return Iterable.promiseReduce<string, LuxParsedAnnotation>(
		await annotationFrom(parameters),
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
				Fail(LuxError.multipleIds({
					"annotation": parameters["source"],
				})) :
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

type LuxDirectives = Undepartial<LuxFullDirectives>;

/**
 * Type of values that can be passed into and out of functions from the
 * `Directives` module ({@link withAnnotation|Directives.withAnnotation} and
 * others). It includes `null`, `undefined`, and plain objects whose key-value
 * pairs are directives as entered in JSX.
 *
 * This type is known as `Lux.DirectivesType` to avoid a name collision with
 * `Lux.Directives`, the module that houses the transformation functions.
 */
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

const DirectiveEscapablePropNameRegex = /^_(?:_+|.*?:.*)$/;
const DirectivesSlotRegex             = /[&*]\+*/;


function directiveEscape(key: string): string {
	return (
		DirectiveEscapablePropNameRegex.test(key) ?
		Text.deprefix("_", key) :
		key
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
			// out of scope to validate the keys and values. we can,
			// though - must, even - check that the value is a
			// primitive. nullean values get filtered out,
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
		[$annotation]: _annotation,
		[$classList]:  _classList,
		[$styleSet]:   _styleSet,
		...rest
	} = props;
	return rest;
}


function isolateDirectives(
	directives: LuxDirectivesLike,
): LuxDirectives | undefined {
	const annotation = directives?.[$annotation];
	const classList  = directives?.[$classList];
	const styleSet   = directives?.[$styleSet];
	return (
		annotation != null ||
		classList  != null ||
		styleSet   != null ?
		{
			...( annotation != null ? { [$annotation]: annotation } : null),
			...( classList  != null ? { [$classList]:  classList }  : null),
			...( styleSet   != null ? { [$styleSet]:   styleSet }   : null),
		} :
		undefined
	);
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
	const annotation    = await parseAnnotation({
		"tag":    tag,
		"source": rawAnnotation,
	});
	const classes = await classesFrom({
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
		"id":       annotation["id"],
		"classes":  classes,
		"metadata": annotation["metadata"],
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
			name.matchAll(
				new RegExp(DirectivesSlotRegex, "g"),
			).map(([match, ]) => match),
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
						"parentNames":    usedParentChain.map(getTagName),
						"requiredLength": index + 1,
						"tag":            tag,
					})) : Ok(List.cons(
						[match, Text.kebabCase(getTagName(parentNode))],
						state,
					))
				);
			},
			Ok(List.empty()),
		)
	);
	const replacements = new Map(List.toArray(replacementsList));
	const resolvedName = name.replaceAll(
		new RegExp(DirectivesSlotRegex, "g"),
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
			"parentNames":  parentChain.map(getTagName),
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
		}) || undefined
	);
	const resolvedClasses = (
		propsClass != null ? propsClass :
		classesToString(await Promise.all(
			directivesClasses.map(it => resolveName({
				"name":        it,
				"parentChain": parentChain,
				"tag":         tag,
			}))
		)) || undefined
	);
	const resolvedStyles = (
		propsStyle       != null ? propsStyle :
		directivesStyles == null ? undefined :
		await stylesToString({
			"styles": directivesStyles,
			"tag":    tag,
		}) || undefined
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

export type LuxChildrenOfShape<
	C extends LuxRenderable = LuxRenderable,
> = undefined | C | Array<LuxChildrenOfShape<C>>;

/**
 * This is a {@link LuxAsyncChildren|Lux.ChildrenType} specialized to a
 * specific subtype of {@link LuxRenderable|Lux.Renderable}. A
 * {@link LuxComponent|Lux.Component} that specifies its second type variable
 * (the `C` variable) will be asserted and typechecked to only accept
 * (possibly nested) children of that type, that is, children of the type
 * {@link LuxAsyncChildrenOfShape|Lux.ChildrenOfShape}`<C>`.
 */
export type LuxAsyncChildrenOfShape<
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

/**
 * The widest type of what can be passed as children to a luxscript node.
 * It's an arbitrary nesting of arrays and promises that resolve to
 * {@link LuxRenderable|Lux.Renderable}s.
 */
export type LuxAsyncChildren = LuxAsyncChildrenOfShape<LuxRenderable>;

/**
 * What's considered to be an “empty” renderable. These are precisely the ones
 * for which {@link childIsEmpty|Children.isEmpty} returns `true`.
 */
export type LuxEmptyChild = undefined | null | boolean | "";

/**
 * What's considered to be a “primitive” renderable. These are precisely the
 * ones for which {@link childIsPrimitive|Children.isPrimitive} returns
 * `true`.
 */
export type LuxPrimitiveChild = (
	| LuxEmptyChild
	| string
	| number
	| bigint
	| LuxNodeInterface<"html">
);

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


function childrenAreAllEmpty(
	children: LuxRenderable[] | undefined,
): boolean {
	return children == null || children.every(childIsEmpty);
}


function childrenAreAllPrimitive(
	children: LuxRenderable[] | undefined,
): boolean {
	return children == null || children.every(childIsPrimitive);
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



/**
 * Type of the second argument to a {@link LuxComponent|Lux.Component}
 * (“the `lux` argument”).
 */
export type LuxComponentKernelInterface<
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

/**
 * Input types of a {@link LuxForwardPipe|Lux.ForwardPipe} as a 3-element
 * array: props, then directives, then children. A `ForwardPipe` receives
 * those three arguments in that order.
 */
export type LuxForwardPipeIn<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = [
	LuxComponentKernelIntrinsicInterface<T, P, C>["props"],
	LuxComponentKernelIntrinsicInterface<T, P, C>["directives"],
	LuxComponentKernelIntrinsicInterface<T, P, C>["children"],
];

/**
 * Output type of a {@link LuxForwardPipe|Lux.ForwardPipe}. It's the same as
 * the input type ({@link LuxForwardPipeIn|Lux.ForwardPipeIn}), except it's
 * not “spread”, since functions can't return multiple values.
 */
export type LuxForwardPipeOut<
	T extends TagName       = TagName,
	C extends LuxRenderable = LuxRenderable,
> = LuxForwardPipeIn<T, AnyObject, C>;

/**
 * The type of a ‘transformation pipe’: a function that can be optionally
 * supplied as the second argument to {@link forward} to transform the props,
 * directives, and children before passing them on to an HTML element.
 *
 * @see {@link LuxForwardPipeIn|Lux.ForwardPipeIn}
 * @see {@link LuxForwardPipeOut|Lux.ForwardPipeOut}
 */
export type LuxForwardPipe<
	T extends TagName       = TagName,
	P extends Props         = Props,
	C extends LuxRenderable = LuxRenderable,
> = FunctionOf<LuxForwardPipeIn<T, P, C>, LuxForwardPipeOut<T, C>>;


/**
 * Shorthand way to define function components that just wrap corresponding
 * HTML nodes with minimal changes, namely possibly transformations to the
 * props, directives, and children.
 *
 * Define wrapping components as follows:
 * ```ts
 * const a: Lux.Component = (_, lux) => $("a", ...forward(lux, pipe?));
 * ```
 * i.e. by passing the `lux` object from the second argument of the function
 * component into `forward` and passing the result as spread arguments after
 * the first argument to {@link createElement}. The optional `pipe` argument
 * takes a {@link LuxForwardPipe|Lux.ForwardPipe}, a function that accepts the
 * props, directives, and children, in that order, transforms them, and
 * returns a 3-element array of them in the same order.
 *
 * @param lux The `lux` object from the defining component.
 * @param [pipe] Optionally, a ‘transformation pipe’.
 * @returns An array of the correct format to be given as rest arguments to
 * {@link createElement} after its first argument.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/08-picoparser.md|tutorial: Picoparser}
 */
export function forward<
	T extends TagName,
	P extends Props,
	C extends LuxRenderable,
>(
	lux: Pick<
		LuxComponentKernelIntrinsicInterface<T, P, C>,
		"props" | "directives" | "children"
	>,
	pipe?: Nullish<LuxForwardPipe<T, P, C>>,
): Tail<LuxFactoryAtomicInputs<T, C>> {
	const preforwarded = [lux.props, lux.directives, lux.children] as const;
	const forwarded = pipe?.(...preforwarded) ?? preforwarded;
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


/**
 * Creates a context.
 *
 * Annotate this function with the type of the context payload and, optionally,
 * supply it with a context name for debugging purposes. The function returns
 * an object with properties `use` and `layer`, used respectively for accessing
 * the current value of the context and for providing one in the JSX tree.
 *
 * @param [name] Name of the context.
 * @returns `{ use, layer }` object for consuming and providing the context.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/07-context.md|tutorial: context}
 */
export function createContext<V extends ContextValue>(name?: string): {
	"use":   LuxContextAccessor<V>;
	"layer": LuxComponent<LuxContextProp<V>>;
} {
	const $       = createElement;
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


	getStack(id: symbol): List.List<V> {
		return this.#values.getOrInsertComputed(id, List.empty);
	}


	setStack(id: symbol, stack: List.List<V>): void {
		this.#values.set(id, stack);
	}


	load(value: V): LuxActiveContextInterface {
		return new LuxActiveContext(this, value);
	}


	peek(id: symbol): Promise<V> {
		const stack = this.getStack(id);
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


class LuxActiveContext<
	V extends ContextValue,
> implements LuxActiveContextInterface {
	readonly #context: LuxContext<V>;
	readonly #value:   V;

	constructor(context: LuxContext<V>, value: V) {
		this.#context = context;
		this.#value   = value;
	}


	push(id: symbol): void {
		const newStack = List.cons(this.#value, this.#context.getStack(id));
		this.#context.setStack(id, newStack);
	}


	pop(id: symbol): void {
		const stack = this.#context.getStack(id);
		/* node:coverage disable */
		if (stack.length === 0) {
			panic(LuxParadox.asymmetricContexts());
		}
		/* node:coverage enable */
		else {
			const [, tail] = stack;
			this.#context.setStack(id, tail);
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



type LuxPicoparserState = (
	| "default"
	| "maybeTagStart"
	| "maybeClosingStart"
	| "nonClosingStart"
	| "nonClosingEnd"
	| "closingStart"
	| "closingEnd"
	| "voidEnd"
	| "attributeName"
	| "attributeValueStart"
	| "attributeValue"
);

type LuxPicoparserTokenKind = (
	| "text"
	| "openingTag"
	| "voidTag"
	| "closingTag"
);

type LuxPicoparserToken<
	K extends LuxPicoparserTokenKind = LuxPicoparserTokenKind,
> = UnionDiscriminatedBy<"type", {
	"text": {
		"text":        string;
	};
	"openingTag": {
		"tag":         string;
		"depth":       number;
		"attributes"?: Record<string, string> | undefined;
	};
	"voidTag": {
		"tag":         string;
		"depth":       number;
		"attributes"?: Record<string, string> | undefined;
	};
	"closingTag": {
		"tag":         string;
		"depth":       number;
	};
}>[K];

type LuxPicoparserParseError = {
	"expectedCharacters": string;
	"foundCharacter":     string;
	"index":              number;
	"state":              LuxPicoparserState;
};

type LuxPicoparserDepthError = {
	"depth": number;
	"index": number;
	"state": LuxPicoparserState;
};

type LuxPicoparserError = LuxPicoparserParseError | LuxPicoparserDepthError;

type LuxPicoparserComponentRecord = Record<
	string,
	LuxComponent<Record<string, string>, LuxRenderable>
>;


async function assembleToken({
	opening,
	closing,
	children,
	components,
}: {
	"opening":    LuxPicoparserToken<"openingTag" | "voidTag">;
	"closing":    LuxPicoparserToken<"closingTag" | "voidTag">;
	"children":   LuxPicoparserToken[];
	"components": LuxPicoparserComponentRecord;
}): Promise<LuxRenderable> {
	const $           = createElement;
	const openingName = opening["tag"];
	const closingName = closing["tag"];
	const name = (
		openingName === "" && closingName === "" ? "" :
		openingName !== "" && closingName === "" ? openingName :
		openingName === "" && closingName !== "" ? closingName :
		openingName === closingName              ? openingName :
		undefined
	);
	if (name == null) {
		return Fail(LuxError.picoparserInconsistentName({
			"opening": openingName,
			"closing": closingName,
		}));
	} else {
		const component: (
			| LuxComponent<Record<string, string>>
			| undefined
		) = name !== "" ? components[name] : (_, lux) => {
			return $("", lux.directives, lux.children);
		}
		if (component == null) {
			return Fail(LuxError.picoparserDidntFindTag({
				"componentSet": new Set(Object.keys(components)),
				"tag":          name,
			}));
		} else {
			const props = opening["attributes"] ?? {};
			const assembledChildren = await assembleTokenTree({
				"tokens":     children,
				"components": components,
			});
			return $(component, props, assembledChildren);
		}
	}
}


async function assembleTokenTree({
	tokens,
	components,
}: {
	"tokens":     LuxPicoparserToken[];
	"components": LuxPicoparserComponentRecord;
}): Promise<LuxRenderable[]> {
	const [token, ...rest] = tokens;
	switch (token?.["type"]) {
		case undefined: return [];
		case "text":    return [
			token["text"],
			...await assembleTokenTree({
				"tokens":     rest,
				"components": components,
			}),
		];
		case "voidTag": return [
			await assembleToken({
				"opening":    token,
				"closing":    token,
				"children":   [],
				"components": components,
			}),
			...await assembleTokenTree({
				"tokens":     rest,
				"components": components,
			}),
		];
		case "openingTag": {
			const depth = token["depth"];
			const matchingClosingIndex = tokens.findIndex(it => (
				it["type"] === "closingTag" && it["depth"] === depth
			));
			if (matchingClosingIndex === -1) {
				return Fail(LuxError.picoparserUnmatchedOpeningTag({
					"opening": token["tag"],
				}));
			} else {
				const matchingClosing = tokens[matchingClosingIndex];
				if (matchingClosing?.["type"] !== "closingTag") {
					panic(LuxParadox.picoparserImpossibleTag());
				} else {
					const innerTokens = tokens.slice(1, matchingClosingIndex);
					const outerTokens = tokens.slice(matchingClosingIndex + 1);
					return [
						await assembleToken({
							"opening":    token,
							"closing":    matchingClosing,
							"children":   innerTokens,
							"components": components,
						}),
						...await assembleTokenTree({
							"tokens":     outerTokens,
							"components": components,
						}),
					];
				}
			}
		}
		case "closingTag": {
			return Fail(LuxError.picoparserUnmatchedClosingTag({
				"closing": token["tag"],
			}));
		}
		default: return unreachable(token);
	}
}


function picoparse(input: string): Promise<LuxPicoparserToken[]> {
	const parser = new LuxPicoparser(input);
	parser.parse();
	return parser.result();
}


async function picoparseAndConvert({
	input,
	components,
}: {
	"input":      string;
	"components": LuxPicoparserComponentRecord;
}): Promise<LuxRenderable[]> {
	return assembleTokenTree({
		"tokens":     await picoparse(input),
		"components": components,
	});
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


export class LuxPicoparser {
	readonly #characters: string[];
	readonly #string:     string;
	#attributeName:       string                         = "";
	#attributeValue:      string                         = "";
	#attributes:          List.List<[string, string]>    = List.empty();
	#currentCharacter:    string                         = "";
	#currentIndex:        number                         = 0;
	#depth:               number                         = 0;
	#error:               LuxPicoparserError | undefined = undefined;
	#state:               LuxPicoparserState             = "default";
	#tag:                 string                         = "";
	#text:                string                         = "";
	#tokens:              List.List<LuxPicoparserToken>  = List.empty();

	constructor(stringToParse: string) {
		this.#string     = stringToParse;
		this.#characters = [...this.#string];
	}


	#depthError(): LuxPicoparserDepthError {
		return {
			"depth": this.#depth,
			"index": this.#currentIndex + 1,
			"state": this.#state,
		};
	}


	#parseError(expectedCharacters?: string): LuxPicoparserParseError {
		return {
			"expectedCharacters": expectedCharacters ?? "any character",
			"foundCharacter":     this.#currentCharacter || "EOF",
			"index":              this.#currentIndex + 1,
			"state":              this.#state,
		};
	}


	#setAttributesToPush(type: "boolean" | "full"): void {
		const name  = this.#attributeName;
		const value = this.#attributeValue;
		const expandedValue = (
			type === "full" ?
			value.replaceAll("&quot;", '"').replaceAll("&amp;", "&") :
			"\x00"
		);
		this.#attributes = List.cons([name, expandedValue], this.#attributes);
		this.#attributeName  = "";
		this.#attributeValue = "";
	}


	#setTokensToPush(token: LuxPicoparserToken): void {
		this.#tokens = List.cons(token, this.#tokens);
	}


	#setTokensToPushText(): void {
		const text = this.#text;
		if (text !== "") {
			const expandedText = (
				text.replaceAll("&lt;", "<").replaceAll("&amp;", "&")
			);
			this.#setTokensToPush({
				"type": "text",
				"text": expandedText,
			});
		}
		this.#text = "";
	}


	#setTokensToPushTag(type: "opening" | "closing" | "void"): void {
		this.#setTokensToPush({
			"type":       `${type}Tag`,
			"tag":        this.#tag,
			"depth":      type === "closing" ? this.#depth - 1 : this.#depth,
			"attributes": (
				type !== "closing" ?
				Object.fromEntries(List.toArray(this.#attributes)) :
				undefined
			),
		});
		this.#tag        = "";
		this.#attributes = List.empty();
		this.#depth      = (
			type === "opening" ? this.#depth + 1 :
			type === "closing" ? this.#depth - 1 :
			this.#depth
		);
	}


	#doDefault(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === "<": {
				this.#state = "maybeTagStart";
			} break;
			case c !== "": {
				this.#text += c;
			} break;
			default: {
				this.#error = this.#parseError();
			}
		}
	}


	#doMaybeTagStart(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === "/": {
				this.#state = "maybeClosingStart";
			} break;
			case /^[A-Za-z_]$/.test(c): {
				this.#setTokensToPushText();
				this.#tag  += c;
				this.#state = "nonClosingStart";
			} break;
			case c === ">": {
				this.#setTokensToPushText();
				this.#setTokensToPushTag("opening");
				this.#state = "default";
			} break;
			case c !== "": {
				this.#text += "<" + c;
				this.#state = "default";
			} break;
			default: {
				this.#error = this.#parseError();
			}
		}
	}


	#doMaybeClosingStart(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === ">": {
				this.#setTokensToPushText();
				this.#setTokensToPushTag("closing");
				this.#state = "default";
			} break;
			case /^[A-Za-z_]$/.test(c): {
				this.#setTokensToPushText();
				this.#tag  += c;
				this.#state = "closingStart";
			} break;
			case c !== "": {
				this.#text += "</" + c;
				this.#state = "default";
			} break;
			default: {
				this.#error = this.#parseError();
			}
		}
	}


	#doNonClosingStart(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === ">": {
				this.#setTokensToPushTag("opening");
				this.#state = "default";
			} break;
			case /^[A-Za-z0-9_-]$/.test(c): {
				this.#tag += c;
			} break;
			case /^\s$/.test(c): {
				this.#state = "nonClosingEnd";
			} break;
			case c === "/": {
				this.#state = "voidEnd";
			} break;
			default: {
				this.#error = this.#parseError(
					'">" | "/" | [A-Za-z0-9_-] | \\s',
				);
			}
		}
	}


	#doNonClosingEnd(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === ">": {
				this.#setTokensToPushTag("opening");
				this.#state = "default";
			} break;
			case /^[A-Za-z_]$/.test(c): {
				this.#attributeName += c;
				this.#state          = "attributeName";
			} break;
			case c === "/": {
				this.#state = "voidEnd";
			} break;
			case /^\s$/.test(c): break;
			default: {
				this.#error = this.#parseError(
					'">" | "/" | [A-Za-z_] | \\s',
				);
			}
		}
	}


	#doClosingStart(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === ">": {
				this.#setTokensToPushTag("closing");
				this.#state = "default";
			} break;
			case /^[A-Za-z0-9_-]$/.test(c): {
				this.#tag += c;
			} break;
			case /^\s$/.test(c): {
				this.#state = "closingEnd";
			} break;
			default: {
				this.#error = this.#parseError(
					'">" | [A-Za-z0-9_-] | \\s',
				);
			}
		}
	}


	#doClosingEnd(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === ">": {
				this.#setTokensToPushTag("closing");
				this.#state = "default";
			} break;
			case /^\s$/.test(c): break;
			default: {
				this.#error = this.#parseError(
					'">" | \\s',
				);
			}
		}
	}


	#doVoidEnd(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === ">": {
				this.#setTokensToPushTag("void");
				this.#state = "default";
			} break;
			default: {
				this.#error = this.#parseError('">"');
			}
		}
	}


	#doAttributeName(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === "=": {
				this.#state = "attributeValueStart";
			} break;
			case /^[A-Za-z0-9_:-]$/.test(c): {
				this.#attributeName += c;
			} break;
			case /^\s$/.test(c): {
				this.#setAttributesToPush("boolean");
				this.#state = "nonClosingEnd";
			} break;
			default: {
				this.#error = this.#parseError(
					'"=" | [A-Za-z0-9_:-] | \\s',
				);
			}
		}
	}


	#doAttributeValueStart(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === '"': {
				this.#attributeValue = "";
				this.#state          = "attributeValue";
			} break;
			default: {
				this.#error = this.#parseError('"\\""');
			}
		}
	}


	#doAttributeValue(): void {
		const c = this.#currentCharacter;
		switch (true) {
			case c === '"': {
				this.#setAttributesToPush("full");
				this.#state = "nonClosingEnd";
			} break;
			case c !== "": {
				this.#attributeValue += c;
			} break;
			default: {
				this.#error = this.#parseError();
			}
		}
	}


	#doParseByState(): void {
		switch (this.#state) {
			case "default":             this.#doDefault();             break;
			case "maybeTagStart":       this.#doMaybeTagStart();       break;
			case "maybeClosingStart":   this.#doMaybeClosingStart();   break;
			case "nonClosingStart":     this.#doNonClosingStart();     break;
			case "nonClosingEnd":       this.#doNonClosingEnd();       break;
			case "closingStart":        this.#doClosingStart();        break;
			case "closingEnd":          this.#doClosingEnd();          break;
			case "voidEnd":             this.#doVoidEnd();             break;
			case "attributeName":       this.#doAttributeName();       break;
			case "attributeValueStart": this.#doAttributeValueStart(); break;
			case "attributeValue":      this.#doAttributeValue();      break;
			default:                    unreachable(this.#state);
		}
	}


	parse(): void {
		for (const [index, c] of this.#characters.entries()) {
			this.#currentCharacter = c;
			this.#currentIndex     = index;
			this.#doParseByState();
			if (this.#error != null || this.#depth < 0) break;
		}
		this.#currentCharacter = "";
		this.#currentIndex     = this.#characters.length;
		if (this.#error == null && this.#state !== "default") {
			this.#error = this.#parseError();
		} else if (this.#error == null && this.#depth !== 0) {
			this.#error = this.#depthError();
		} else if (this.#error == null) {
			// if we still have any text, push it
			this.#setTokensToPushText();
		}
	}


	result(): Promise<LuxPicoparserToken[]> {
		return (
			this.#error != null ?
			Fail(LuxError.picoparserParseError({
				"error": this.#error,
				"input": this.#string,
			})) :
			Ok(List.toArray(this.#tokens).toReversed())
		);
	}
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

export type LuxHtmlMode = (
	| "normal"
	| "void"
	| "rawText"
	| "escapableRawText"
	| "comment"
	| "foreign"
	| "text"
);

type LuxParentList  = List.List<LuxNodeInterface>;
type LuxParentChain = LuxNodeInterface[];

/**
 * Type of the first and only argument to the abstract `run` method of the
 * `Traverser` class, containing an easily switch-case-able description of
 * what event is currently being processed and the payload of the associated
 * node.
 */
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
		"when":  "before" | "amidst" | "after";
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

/**
 * Type of the `run` abstract method of the `Traverser` class: a function
 * that takes a {@link LuxTraverserCallbackFrame|Lux.TraverserCallbackFrame}
 * and returns `void` or a `Promise<void>`.
 */
export type LuxTraverserCallback = Action<LuxTraverserCallbackFrame>;

type OmitIt<
	T extends LuxTraverserCallbackFrame,
> = T extends T ? Omit<T, "it"> : never;

type It = OmitIt<LuxTraverserCallbackFrame>;

const AtText    = { "at": "text" }    as const satisfies It;
const AtStart   = { "at": "start" }   as const satisfies It;
const AtEnd     = { "at": "end" }     as const satisfies It;
const AtRawHtml = { "at": "html" }    as const satisfies It;
const AtDoctype = { "at": "doctype" } as const satisfies It;

const BeforeComment = {
	"at":   "comment",
	"when": "before",
} as const satisfies It;

const AmidstComment = {
	"at":   "comment",
	"when": "amidst",
} as const satisfies It;

const AfterComment = {
	"at":   "comment",
	"when": "after",
} as const satisfies It;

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


function getHtmlMode(node: LuxNodeInterface): LuxHtmlMode | undefined {
	const tag = getTagName(node);
	return (
		node.type === "comment" ? "comment" :
		node.type === "atomic"  ? (
			Html.isVoidElement(tag)             ? "void" :
			Html.isRawTextElement(tag)          ? "rawText" :
			Html.isEscapableRawTextElement(tag) ? "escapableRawText" :
			Html.isForeignElementBoundary(tag)  ? "foreign" :
			undefined
		) :
		undefined
	);
}


/**
 * Abstract class to derive custom ‘traversers’ from:
 * classes that can traverse a JSX node tree to compute some property of it,
 * usually to use that information in a subsequent render.
 *
 * @property state The accumulated state.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/15-the-traverser-class.md|tutorial: the Traverser class}
 */
export abstract class LuxTraverser<T> {
	readonly #id:  symbol                  = Symbol();
	#parentList:   LuxParentList           = List.empty();
	#htmlModeList: List.List<LuxHtmlMode>;
	state:         T;

	/**
	 * @param initialState Starting value of the accumulated state.
	 * @param [mode="normal"] Starting value of the “HTML mode”.
	 */
	constructor(initialState: T, mode?: LuxHtmlMode) {
		this.#htmlModeList = List.of(mode ?? "normal");
		this.state         = initialState;
	}


	/**
	 * Get the currently traversed node.
	 */
	protected get currentNode(): LuxNodeInterface | undefined {
		return this.#parentList[0];
	}


	/**
	 * Get the current “HTML mode”.
	 */
	protected get htmlMode(): LuxHtmlMode {
		return this.#htmlModeList[0] ?? "normal";
	}


	/**
	 * Get the current full list of ancestors of the current node, starting
	 * with the current node itself at index 0 and progressively higher
	 * ancestors at higher indices.
	 */
	protected get parentChain(): LuxParentChain {
		return LuxTraverser.#cachedFlatten(this.#parentList);
	}


	#setHtmlModeListToPush(node: LuxNodeInterface): void {
		if (this.htmlMode !== "text") {
			const modeToPush = getHtmlMode(node);
			if (modeToPush != null) {
				this.#htmlModeList = List.cons(
					modeToPush,
					this.#htmlModeList,
				);
			}
		}
	}


	#setHtmlModeListToPop(node: LuxNodeInterface): void {
		if (this.htmlMode !== "text") {
			const modeToPop = getHtmlMode(node);
			if (modeToPop != null) {
				const [modeListHead, modeListTail] = this.#htmlModeList;
				if (modeListHead !== modeToPop || modeListTail == null) {
					/* node:coverage disable */
					panic(LuxParadox.asymmetricHtmlModeList());
					/* node:coverage enable */
				} else {
					this.#htmlModeList = modeListTail;
				}
			}
		}
	}


	#setParentListToPush(node: LuxNodeInterface): void {
		if (getTagName(node) !== "") {
			this.#parentList = List.cons(node, this.#parentList);
		}
	}


	#setParentListToPop(node: LuxNodeInterface): void {
		if (getTagName(node) !== "") {
			const [parentListHead, parentListTail] = this.#parentList;
			if (parentListHead !== node || parentListTail == null) {
				/* node:coverage disable */
				panic(LuxParadox.asymmetricParentChain());
				/* node:coverage enable */
			} else {
				this.#parentList = parentListTail;
			}
		}
	}


	#doContextPush(node: LuxNodeInterface<"context">): void {
		const context = node.inner.context;
		context.push(this.#id);
	}


	#doContextPop(node: LuxNodeInterface<"context">): void {
		const context = node.inner.context;
		context.pop(this.#id);
	}


	#asyncDoCheckValidity(frame: LuxTraverserCallbackFrame): Promise<void> {
		const { at, it } = frame;
		if (
			this.htmlMode === "text" && (
				at === "atomic"  ||
				at === "comment" ||
				at === "doctype"
			)
		) {
			return Fail(LuxError.htmlSpecificNodeInTextMode({
				"shallowNode": drawChildrenShallowly(it),
			}));
		} else {
			return Ok(undefined);
		}
	}


	#asyncDoCheckChildValidity({
		child,
		parent,
	}: {
		"child":  LuxRenderable,
		"parent": LuxNodeInterface,
	}): Promise<void> {
		if (this.htmlMode === "void") {
			return Fail(LuxError.childrenInVoid({
				"tag":          getTagName(parent),
				"shallowChild": drawChildrenShallowly(child),
			}));
		} else {
			const isNotPrimitive = childIsNotPrimitive(child);
			if (
				isNotPrimitive && (
					this.htmlMode === "rawText" ||
					this.htmlMode === "escapableRawText"
				)
			) {
				return Fail(LuxError.nonPrimitiveChildrenInRawText({
					"tag":          getTagName(parent),
					"shallowChild": drawChildrenShallowly(child),
				}));
			} else if (
				isNotPrimitive && this.htmlMode === "comment"
			) {
				return Fail(LuxError.nonPrimitiveChildrenInComment({
					"shallowChild": drawChildrenShallowly(child),
				}));
			} else {
				return Ok(undefined);
			}
		}
	}


	async #asyncDoRunCallback(
		frame: LuxTraverserCallbackFrame,
	): Promise<void> {
		await this.#asyncDoCheckValidity(frame);
		// this.run(frame) updates the internal state.
		// to signal an error during traversal, .run() can either throw
		// or return a failed promise.
		await this.run(frame);
	}


	async #asyncDoRunCallbackOnChildren(frame: Extract<
		LuxTraverserCallbackFrame,
		{ "at": "comment" | "fragment" | "context" | "atomic" }
	>): Promise<void> {
		const { it }   = frame;
		const children = getChildren(it);
		if (children != null) {
			const demptyChildren = children.filter(childIsDempty);
			for (const [index, entry] of demptyChildren.entries()) {
				await this.#asyncDoCheckChildValidity({
					"child":  entry,
					"parent": it,
				});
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
		this.#setHtmlModeListToPush(it);
		await this.#asyncDoRunCallback({ ...BeforeComment, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstComment, it });
		await this.#asyncDoRunCallback({ ...AfterComment, it });
		this.#setHtmlModeListToPop(it);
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
		this.#setParentListToPush(it);
		this.#setHtmlModeListToPush(it);
		await this.#asyncDoRunCallback({ ...BeforeAtomic, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstAtomic, it });
		await this.#asyncDoRunCallback({ ...AfterAtomic, it });
		this.#setHtmlModeListToPop(it);
		this.#setParentListToPop(it);
	}


	async #asyncDoVirtual(it: LuxNodeInterface<"virtual">): Promise<void> {
		this.#setParentListToPush(it);
		await this.#asyncDoRunCallback({ ...BeforeVirtual, it });
		await this.#asyncDoNode(await run(this.#id, it));
		await this.#asyncDoRunCallback({ ...AfterVirtual, it });
		this.#setParentListToPop(it);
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


	/**
	 * Traverse a nested promise-array structure of luxscript children (such
	 * as JSX nodes) and return a Promise that resolves if the traversal was
	 * successful. Mutates `this.state`; to read the result of the traversal,
	 * read `this.state` after awaiting the Promise.
	 *
	 * @param children Children to be traversed.
	 * @returns Promise that resolves with no value or rejects on error.
	 */
	async traverse(children: LuxAsyncChildrenOfShape): Promise<void> {
		await this.#asyncDoRunCallback(AtStart);
		for (const node of await childrenToAwaitedArray(children)) {
			await this.#asyncDoNode(node);
		}
		await this.#asyncDoRunCallback(AtEnd);
		/* node:coverage disable */
		if (this.#parentList.length !== 0) {
			panic(LuxParadox.asymmetricParentChain());
		}
		/* node:coverage enable */
	}


	/**
	 * Abstract method that defines the custom Traverser's traversal logic.
	 * Override it to create a custom Traverser.
	 *
	 * @param frame
	 * @param frame.at String identifying the current node type.
	 * @param frame.when String identifying the node event type, if applicable.
	 * @param frame.it Payload for the current node.
	 * @abstract
	 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/15-the-traverser-class.md|tutorial: the Traverser class}
	 */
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



const DocumentModes = [
	"html",
	"text",
] as const;

const TrailingSlashModes = [
	"compact",
	"comfortable",
	"spacious",
] as const;

const AlwaysEscapedCharacters: readonly string[] = [
	"<",
	"\"",
	"&",
] as const;

type LuxDocumentMode      = (typeof DocumentModes)[number];
type LuxTrailingSlashMode = (typeof TrailingSlashModes)[number];

type LuxHtmlEscapes = Record<string, string>;

type LuxSettingsInterface = {
	additionalEscapes:     LuxHtmlEscapes;
	allCapsDoctype:        boolean;
	documentMode:          LuxDocumentMode;
	finalNewline:          boolean;
	htmlVoidTrailingSlash: boolean;
	indentationString:     string;
	indentHtmlTag:         boolean;
	newlineString:         string;
	trailingSlash:         LuxTrailingSlashMode;
	xmlEmptyElementsVoid:  boolean;
};

/**
 * Type of the settings object that can be passed to any of the Renderer
 * functions to control their output.
 *
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/11-renderer-settings.md|tutorial: renderer settings}
 */
export type LuxPartialSettingsInterface = Partial<LuxSettingsInterface>;

const DefaultSettings: LuxSettingsInterface = {
	additionalEscapes:     {},
	allCapsDoctype:        true,
	documentMode:          "html",
	finalNewline:          true,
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
		if (typeof escapand !== "string" || typeof escape !== "string") {
			return false;
		} else if ([...escapand].length === 0) {
			return false;
		} else if (AlwaysEscapedCharacters.includes(escapand)) {
			return false;
		} {
			const { result, to } = Html.resolveCharacterReference(escape);
			return (
				result === "decimal" ? to === escapand :
				result === "hex"     ? to === escapand :
				result === "invalid" ? false :
				result === "named"   ? true  :
				unreachable(result)
			);
		}
	}
}


class LuxSettings implements LuxSettingsInterface {
	readonly additionalEscapes:     LuxHtmlEscapes;
	readonly allCapsDoctype:        boolean;
	readonly documentMode:          LuxDocumentMode;
	readonly finalNewline:          boolean;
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
		this.documentMode          = that.documentMode;
		this.finalNewline          = that.finalNewline;
		this.htmlVoidTrailingSlash = that.htmlVoidTrailingSlash;
		this.indentationString     = that.indentationString;
		this.indentHtmlTag         = that.indentHtmlTag;
		this.newlineString         = that.newlineString;
		this.trailingSlash         = that.trailingSlash;
		this.xmlEmptyElementsVoid  = that.xmlEmptyElementsVoid;
	}


	static schema: Schema.Validator = (
		Schema.shape({
			allCapsDoctype:        Schema.boolean,
			documentMode:          Schema.oneOf(DocumentModes),
			finalNewline:          Schema.boolean,
			htmlVoidTrailingSlash: Schema.boolean,
			indentationString:     Schema.match(/^(?:\x20*|\t)$/),
			indentHtmlTag:         Schema.boolean,
			newlineString:         Schema.match(/^\r?\n?$/),
			trailingSlash:         Schema.oneOf(TrailingSlashModes),
			xmlEmptyElementsVoid:  Schema.boolean,
			additionalEscapes:     (
				Schema.objectOfPairs(
					Schema.custom(
						"<correct [character, escape] pair>",
						validateCharacterReference,
					),
				)
			),
		} as const satisfies AllKeysOf<LuxSettingsInterface>)
	);


	static init(
		settings: Partial<LuxSettingsInterface> | undefined,
	): LuxSettingsInterface {
		return (
			settings == null ?
			DefaultSettings :
			Record.deepMerge(settings, DefaultSettings)
		);
	}


	static validate(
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



/*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*\
│                                                                                                     │
│       %%%%%%   %%%%%    %%%%%%   %%%%%%   %%  %%   %%  %%    %%%%%    %%%%%   %%%%%%   %%%%%        │
│         %%     %%  %%   %%       %%       %%  %%   %%  %%   %%       %%       %%       %%  %%       │
│         %%     %%%%%    %%%%%    %%%%%    %%%%%%   %%  %%   %% %%%   %% %%%   %%%%%    %%%%%        │
│         %%     %%  %%   %%       %%       %%  %%   %%  %%   %%  %%   %%  %%   %%       %%  %%       │
│         %%     %%  %%   %%%%%%   %%%%%%   %%  %%    %%%%     %%%%%    %%%%%   %%%%%%   %%  %%       │
│                                                                                                     │
\*╶─────────────────────────────────────────────────────────────────────────────────────────────────╴*/



type LuxNodeLayout = (
	| "block"
	| "inline"
	| "inlineBlock"
	| "fragment"
	| "stacked"
);

type LuxAttribute = (
	| { "type": "omit",    "value"?: never }
	| { "type": "boolean", "value"?: never }
	| { "type": "string",  "value":  string }
);

type LuxNodeMetadata = {
	"layout":           LuxNodeLayout;
	"spacedAttributes": boolean;
	"innerLeft":        boolean;
	"innerRight":       boolean;
	"outerLeft":        boolean;
	"outerRight":       boolean;
	"newline":          boolean;
};

type LuxResolvedNodeData = {
	"type":                  LuxNodeKind;
	"tag":                   string;
	"props":                 Nullish<object>;
	"children":              LuxRenderable[] | undefined;
	"metadata":              LuxNodeMetadata;
	"isVoid":                boolean;
	"drawTrailingSlash":     boolean;
	"tagExists":             boolean;
	"childrenExist":         boolean;
	"indentChildren":        boolean;
	"newlineAroundChildren": boolean;
};

type LuxChunkKind = (
	| "empty"
	| "space"
	| "newline"
	| "trueNewline"
	| "indentation"
	| "text"
	| "rawText"
	| "doctype"
	| "commentStart"
	| "commentEnd"
	| "openingTagStart"
	| "closingTagStart"
	| "nonVoidTagEnd"
	| "voidTagEnd"
	| "booleanProp"
	| "fullPropStart"
	| "fullPropValue"
	| "fullPropEnd"
);

type LuxChunkInterface<
	K extends LuxChunkKind = LuxChunkKind,
> = UnionDiscriminatedBy<"type", {
	"empty":           object;
	"space":           object;
	"newline":         object;
	"trueNewline":     object;
	"commentStart":    object;
	"commentEnd":      object;
	"nonVoidTagEnd":   object;
	"voidTagEnd":      object;
	"fullPropEnd":     object;
	"indentation":     { level: number };
	"text":            { text: string };
	"rawText":         { text: string };
	"doctype":         { doctype: string };
	"openingTagStart": { tag: string };
	"closingTagStart": { tag: string };
	"booleanProp":     { propName: string };
	"fullPropStart":   { propName: string };
	"fullPropValue":   { propValue: string };
}>[K];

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
	"spacedAttributes": false,
	"innerLeft":        false,
	"innerRight":       false,
	"outerLeft":        false,
	"outerRight":       false,
	"newline":          false,
} as const satisfies Omit<LuxNodeMetadata, "layout">;


function initialHtmlMode(settings: LuxSettingsInterface): LuxHtmlMode {
	const documentMode = settings.documentMode;
	return (
		documentMode === "html" ? "normal" :
		documentMode === "text" ? "text" :
		unreachable(documentMode)
	);
}


function checkPropName({
	name,
	tag,
}: {
	"name": string;
	"tag":  string;
}): Promise<string> {
	return (
		Html.isValidAttributeName(name) ?
		Ok(name) :
		Fail(LuxError.invalidPropName({ "name": name, "tag": tag }))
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
}): Promise<LuxAttribute> {
	return (
		// single-character string consisting of a null byte
		// gets rendered as a boolean attribute! this is so that we can
		// support boolean attributes in the Picoparser without requiring
		// po its components can take Record<string, string | true> or w/e
		value == null                       ||
		value === false                      ? Ok({ "type": "omit" }) :
		value === true  || value === "\x00"  ? Ok({ "type": "boolean" }) :
		typeof value === "string"           ||
		typeof value === "number"           ||
		typeof value === "bigint"            ? Ok({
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
				Compare.putFirst("width"),
				Compare.putFirst("height"),
				Compare.putLastIf(it => it.startsWith("data-")),
				Compare.putLastIf(it => it.startsWith("aria-")),
				Compare.compare,
			),
		),
	);
}


async function booleanPropChunk(parameters: {
	"name": string;
	"tag":  string;
}): Promise<LuxChunkInterface> {
	return new LuxBooleanPropChunk(await checkPropName(parameters));
}


async function fullPropChunks({
	name,
	tag,
	value,
	indentation,
}: {
	"name":        string;
	"tag":         string;
	"value":       string;
	"indentation": number;
}): Promise<LuxChunkInterface[]> {
	return [
		new LuxFullPropStartChunk(await checkPropName({
			"name": name,
			"tag":  tag,
		})),
		...(
			value.includes("\n") ?
			[
				...value
				.split("\n")
				.map(it => it.trim())
				.filter(it => it !== "")
				.flatMap(it => [
					...indentedNewlineChunks(indentation + 1),
					new LuxFullPropValueChunk(it),
				]),
				...indentedNewlineChunks(indentation),
			] :
			[new LuxFullPropValueChunk(value)]
		),
		new LuxFullPropEndChunk(),
	];
}


async function propChunks({
	name,
	tag,
	value,
	indentation,
}: {
	"name":        string;
	"tag":         string;
	"value":       unknown;
	"indentation": number;
}): Promise<LuxChunkInterface[]> {
	if (name === $children) {
		return [];
	} else {
		const {
			"type":  propType,
			"value": propValue,
		} = await getPropType({
			"name":  name,
			"tag":   tag,
			"value": value,
		});
		return (
			propType === "omit" ?
			[] :
			propType === "boolean" ?
			[await booleanPropChunk({ "name": name, "tag": tag })] :
			fullPropChunks({
				"name":        name,
				"tag":         tag,
				"value":       propValue,
				"indentation": indentation,
			})
		);
	}
}


async function propsChunks({
	tag,
	props,
	indentation,
}: {
	"tag":         string;
	"props"?:      Nullish<Props>;
	"indentation": number;
}): Promise<LuxChunkInterface[][]> {
	if (props == null || Record.isEmpty(props)) {
		return [];
	} else {
		const drawnProps = await Promise.all(
			sortProps(props)
			.map(([key, value]) => propChunks({
				"name":        directiveEscape(key),
				"tag":         tag,
				"value":       value,
				"indentation": indentation,
			}))
		);
		return drawnProps.map(them => them.filter(it => it.type !== "empty"));
	}
}


function doctypeChunk(doctype: Nullish<string>): Promise<LuxChunkInterface> {
	const theDoctype   = doctype?.trim() ?? "html";
	const doctypeIsBad = !/^html$/i.test(theDoctype);
	return (
		doctypeIsBad ?
		Fail(LuxError.invalidDoctype({
			"doctype": theDoctype,
		})) :
		Ok(new LuxDoctypeChunk(theDoctype))
	);
}


function indentedNewlineChunks(indentation: number): LuxChunkInterface[] {
	return [
		new LuxNewlineChunk(),
		new LuxIndentationChunk(indentation),
	];
}


function indentedTrueNewlineChunks(indentation: number): LuxChunkInterface[] {
	return [
		new LuxTrueNewlineChunk(),
		new LuxIndentationChunk(indentation),
	];
}


function textChunk({
	text,
	escaped,
}: {
	"text":    Nullish<string>;
	"escaped": boolean;
}): LuxChunkInterface {
	return (
		text == null || text === "" ?
		new LuxEmptyChunk() :
		text.trim() === "" ?
		new LuxSpaceChunk() :
		escaped ?
		new LuxTextChunk(text) :
		new LuxRawTextChunk(text)
	);
}


async function openingTagChunks({
	resolvedNode,
	settings,
	indentation,
}: {
	"resolvedNode": LuxResolvedNodeData;
	"settings":     LuxSettingsInterface;
	"indentation":  number;
}): Promise<LuxChunkInterface[]> {
	const {
		"metadata": { spacedAttributes },
		tag,
		props,
		isVoid,
		drawTrailingSlash,
	} = resolvedNode;
	if (!Html.isValidTagName(tag)) {
		return Fail(LuxError.invalidTagName({ "tag": tag }));
	} else {
		const drawnProps = await propsChunks({
			"tag":         tag,
			"props":       props,
			"indentation": spacedAttributes ? indentation + 1 : indentation,
		});
		const propsExist = drawnProps?.flat()?.length !== 0;
		const { trailingSlash } = settings;
		return [
			new LuxOpeningTagStartChunk(tag),
			...(
				!propsExist ?
				[] :
				drawnProps.flatMap(chunks => (
					chunks.length > 0 ? (
						spacedAttributes ?
						[
							...indentedNewlineChunks(indentation + 1),
							...chunks,
						] :
						[
							new LuxSpaceChunk(),
							...chunks,
						]
					) : []
				))
			),
			...(
				propsExist && spacedAttributes ?
				indentedNewlineChunks(indentation) :
				isVoid && drawTrailingSlash && (
					trailingSlash === "spacious" ||
					(trailingSlash === "comfortable" && propsExist)
				) ?
				[new LuxSpaceChunk()] :
				[]
			),
			(
				isVoid ?
				new LuxVoidTagEndChunk() :
				new LuxNonVoidTagEndChunk()
			)
		];
	}
}


function closingTagChunks(
	resolvedNode: LuxResolvedNodeData,
): Promise<LuxChunkInterface[]> {
	const { tag, isVoid } = resolvedNode;
	if (!Html.isValidTagName(tag)) {
		return Fail(LuxError.invalidTagName({ "tag": tag }));
	} else if (isVoid) {
		return Ok([]);
	} else {
		return Ok([
			new LuxClosingTagStartChunk(tag),
			new LuxNonVoidTagEndChunk(),
		]);
	}
}


async function resolveNode({
	node,
	parentChain,
	settings,
	htmlMode,
}: {
	"node":         LuxNodeInterface;
	"parentChain":  LuxParentChain;
	"settings":     LuxSettingsInterface;
	"htmlMode":     LuxHtmlMode;
}): Promise<LuxResolvedNodeData> {
	const type              = node.type;
	const tag               = getTagName(node);
	const props             = getProps(node);
	const directives        = getDirectives(node);
	const children          = getChildren(node);
	const tagExists         = tag !== "";
	const isCommentOrAtomic = tagExists || type === "comment";
	const childrenExist     = !childrenAreAllEmpty(children);
	const hasOnlyText       = childrenAreAllPrimitive(children);
	const flatHtmlTag       = tag === "html" && !settings.indentHtmlTag;
	const defaultLayout     = (
		type === "comment" ? "fragment" :
		tag === ""         ? "fragment" :
		hasOnlyText        ? "inline" :
		"block"
	);
	const defaultMetadata: LuxNodeMetadata = {
		...DefaultMetadata,
		"layout": defaultLayout,
	} as const;
	const resolvedDirectives = await resolveDirectives({
		"directives":  directives,
		"props":       props,
		"metadata":    defaultMetadata,
		"parentChain": parentChain,
		"tag":         tag,
	});
	const rawLayout = resolvedDirectives["metadata"]["layout"];
	const layout = rawLayout === "block" && flatHtmlTag ? "stacked" : rawLayout;
	const indentChildren = (
		isCommentOrAtomic &&
		WhenToIndentChildren[layout]
	);
	const newlineAroundChildren = (
		isCommentOrAtomic &&
		WhenToNewlineAroundChildren[layout]
	);
	const isVoid = (
		htmlMode === "void" ||
		(
			htmlMode === "foreign" &&
			settings.xmlEmptyElementsVoid &&
			!childrenExist
		)
	);
	const drawTrailingSlash = isVoid && (
		htmlMode === "foreign" ||
		settings.htmlVoidTrailingSlash
	);
	return {
		...resolvedDirectives,
		"type":                  type,
		"tag":                   tag,
		"children":              children,
		"isVoid":                isVoid,
		"drawTrailingSlash":     drawTrailingSlash,
		"tagExists":             tagExists,
		"childrenExist":         childrenExist,
		"indentChildren":        indentChildren,
		"newlineAroundChildren": newlineAroundChildren,
	};
}


class LuxEmptyChunk implements LuxChunkInterface<"empty"> {
	readonly type = "empty";
}


class LuxSpaceChunk implements LuxChunkInterface<"space"> {
	readonly type = "space";
}


class LuxNewlineChunk implements LuxChunkInterface<"newline"> {
	readonly type = "newline";
}


class LuxTrueNewlineChunk implements LuxChunkInterface<"trueNewline"> {
	readonly type = "trueNewline";
}


class LuxCommentStartChunk implements LuxChunkInterface<"commentStart"> {
	readonly type = "commentStart";
}


class LuxCommentEndChunk implements LuxChunkInterface<"commentEnd"> {
	readonly type = "commentEnd";
}


class LuxNonVoidTagEndChunk implements LuxChunkInterface<"nonVoidTagEnd"> {
	readonly type = "nonVoidTagEnd";
}


class LuxVoidTagEndChunk implements LuxChunkInterface<"voidTagEnd"> {
	readonly type = "voidTagEnd";
}


class LuxFullPropEndChunk implements LuxChunkInterface<"fullPropEnd"> {
	readonly type = "fullPropEnd";
}


class LuxIndentationChunk implements LuxChunkInterface<"indentation"> {
	readonly type = "indentation";
	readonly level: number;

	constructor(level: number) {
		this.level = level;
	}
}


class LuxTextChunk implements LuxChunkInterface<"text"> {
	readonly type = "text";
	readonly text:  string;

	constructor(text: string) {
		this.text = text;
	}
}


class LuxRawTextChunk implements LuxChunkInterface<"rawText"> {
	readonly type = "rawText";
	readonly text:  string;

	constructor(text: string) {
		this.text = text;
	}
}


class LuxDoctypeChunk implements LuxChunkInterface<"doctype"> {
	readonly type   = "doctype";
	readonly doctype: string;

	constructor(doctype: string) {
		this.doctype = doctype;
	}
}


class LuxOpeningTagStartChunk implements LuxChunkInterface<"openingTagStart"> {
	readonly type = "openingTagStart";
	readonly tag:   string;

	constructor(tag: string) {
		this.tag = tag;
	}
}


class LuxClosingTagStartChunk implements LuxChunkInterface<"closingTagStart"> {
	readonly type = "closingTagStart";
	readonly tag:   string;

	constructor(tag: string) {
		this.tag = tag;
	}
}


class LuxBooleanPropChunk implements LuxChunkInterface<"booleanProp"> {
	readonly type    = "booleanProp";
	readonly propName: string;

	constructor(propName: string) {
		this.propName = propName;
	}
}


class LuxFullPropStartChunk implements LuxChunkInterface<"fullPropStart"> {
	readonly type     = "fullPropStart";
	readonly propName:  string;

	constructor(propName: string) {
		this.propName = propName;
	}
}


class LuxFullPropValueChunk implements LuxChunkInterface<"fullPropValue"> {
	readonly type     = "fullPropValue";
	readonly propValue: string;

	constructor(propValue: string) {
		this.propValue = propValue;
	}
}


class LuxTreehugger extends LuxTraverser<LuxChunkInterface[]> {
	readonly #settings:          LuxSettings;
	readonly #settingsWereEmpty: boolean;
	#indentation:                number = 0;

	constructor(settings?: Partial<LuxSettingsInterface> | undefined) {
		const fullSettings = new LuxSettings(settings);
		super([], initialHtmlMode(fullSettings));
		this.#settings          = fullSettings;
		this.#settingsWereEmpty = settings == null || Record.isEmpty(settings);
	}


	readonly #resolve: (
		node: LuxNodeInterface,
	) => Promise<LuxResolvedNodeData> = cached(node => {
		return resolveNode({
			"node":         node,
			"parentChain":  this.parentChain,
			"settings":     this.#settings,
			"htmlMode":     this.htmlMode,
		});
	});


	#setIndentationToHigher(): void {
		this.#indentation++;
	}


	#setIndentationToLower(): void {
		/* node:coverage disable */
		if (this.#indentation <= 0) {
			panic(LuxParadox.asymmetricIndentation());
		}
		/* node:coverage enable */
		else {
			this.#indentation--;
		}
	}


	#setStateToPushChunk(newChunk: LuxChunkInterface): void {
		if (newChunk.type !== "empty") {
			this.state = [...this.state, newChunk];
		}
	}


	#setStateToPushChunks(newChunks: LuxChunkInterface[]): void {
		const filteredChunks = newChunks.filter(it => (
			it.type !== "empty"
		));
		if (filteredChunks.length > 0) {
			this.state = [...this.state, ...filteredChunks];
		}
	}


	#setStateToPushNewline(): void {
		this.#setStateToPushChunks(indentedNewlineChunks(
			this.#indentation,
		));
	}


	#setStateToPushTrueNewline(): void {
		this.#setStateToPushChunks(indentedTrueNewlineChunks(
			this.#indentation,
		));
	}


	#checkCommentContents(): Promise<void> {
		const chunks = this.state;
		const chunksToCheck = chunks.slice(
			chunks.findLastIndex(it => it.type === "commentStart") + 1,
		);
		const contents = renderChunks(chunksToCheck, this.#settings);
		return (
			!Html.isValidCommentContents(contents) ?
			Fail(LuxError.invalidComment({ "contents": contents })) :
			Ok(undefined)
		);
	}


	#checkRawTextElementContents(tag: string): Promise<void> {
		const chunks = this.state;
		const openingTagStartIndex = chunks.findLastIndex(it => (
			it.type === "openingTagStart" && it.tag === tag
		));
		const chunksToCheck = chunks.slice(
			chunks.findIndex((it, index) => (
				index > openingTagStartIndex &&
				it.type === "nonVoidTagEnd"
			)) + 1,
		);
		const contents = renderChunks(chunksToCheck, this.#settings);
		return (
			!Html.isValidRawTextElementContents(contents, tag) ?
			Fail(LuxError.invalidRawText({
				"contents": contents,
				"tag":      tag,
			})) :
			Ok(undefined)
		);
	}


	async #asyncDoAtStart(): Promise<void> {
		if (!this.#settingsWereEmpty) {
			await LuxSettings.validate(this.#settings);
		}
	}


	#doAtEnd(): void {
		if (this.#settings.finalNewline) {
			this.#setStateToPushNewline();
		}
	}


	#doAtText(text: string | number | bigint): void {
		const stringText = String(text);
		const escaped    = (
			this.htmlMode !== "text"    &&
			this.htmlMode !== "rawText" &&
			this.htmlMode !== "comment"
		);
		this.#setStateToPushChunks(
			stringText
			.split(/\r\n|\n|\r/)
			.map(it => textChunk({
				"text":    it,
				"escaped": escaped,
			}))
		);
	}


	#doAtRawHtml(it: LuxNodeInterface<"html">): void {
		this.#setStateToPushChunk(textChunk({
			"text":    it.inner.content,
			"escaped": false,
		}));
	}


	async #asyncDoAtDoctype(it: LuxNodeInterface<"doctype">): Promise<void> {
		this.#setStateToPushChunk(await doctypeChunk(it.inner.doctype));
	}


	async #asyncDoBeforeLeaf(it: LuxNodeInterface): Promise<void> {
		const resolvedNode = await this.#resolve(it);
		const {
			"metadata": { innerLeft, outerLeft },
			type,
			tagExists,
			childrenExist,
			indentChildren,
			newlineAroundChildren,
		} = resolvedNode;
		if (outerLeft) {
			this.#setStateToPushChunk(new LuxSpaceChunk());
		}
		if (type === "comment") {
			this.#setStateToPushChunk(new LuxCommentStartChunk());
		} else if (tagExists) {
			this.#setStateToPushChunks(await openingTagChunks({
				"resolvedNode": resolvedNode,
				"settings":     this.#settings,
				"indentation":  this.#indentation,
			}));
		}
		if (childrenExist) {
			if (indentChildren) {
				this.#setIndentationToHigher();
			}
			if (newlineAroundChildren) {
				this.#setStateToPushNewline();
			}
			if (innerLeft && !indentChildren && !newlineAroundChildren) {
				this.#setStateToPushChunk(new LuxSpaceChunk());
			}
		}
	}


	async #asyncDoAmidstLeaf(it: LuxNodeInterface): Promise<void> {
		const { "metadata": { layout } } = await this.#resolve(it);
		if (WhenToNewlineBetweenChildren[layout]) {
			this.#setStateToPushNewline();
		}
	}


	async #asyncDoAfterLeaf(it: LuxNodeInterface): Promise<void> {
		const resolvedNode = await this.#resolve(it);
		const {
			"metadata": {
				"newline":    newline,
				"innerRight": innerRight,
				"outerRight": outerRight,
			},
			type,
			tag,
			tagExists,
			childrenExist,
			indentChildren,
			newlineAroundChildren,
		} = resolvedNode;
		if (childrenExist) {
			if (indentChildren) {
				this.#setIndentationToLower();
			}
			if (newlineAroundChildren) {
				this.#setStateToPushNewline();
			}
			if (innerRight && !indentChildren && !newlineAroundChildren) {
				this.#setStateToPushChunk(new LuxSpaceChunk());
			}
		}
		if (type === "comment") {
			await this.#checkCommentContents();
			this.#setStateToPushChunk(new LuxCommentEndChunk());
		} else if (tagExists && this.htmlMode !== "void") {
			if (
				this.htmlMode === "rawText" ||
				this.htmlMode === "escapableRawText"
			) {
				await this.#checkRawTextElementContents(tag);
			}
			this.#setStateToPushChunks(await closingTagChunks(resolvedNode));
		}
		if (newline) {
			this.#setStateToPushTrueNewline();
		}
		if (outerRight && !newline) {
			this.#setStateToPushChunk(new LuxSpaceChunk());
		}
	}


	render(): string {
		return renderChunks(this.state, this.#settings);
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
			case "comment": {
				switch (when) {
					case "before": await this.#asyncDoBeforeLeaf(it); break;
					case "amidst": await this.#asyncDoAmidstLeaf(it); break;
					case "after":  await this.#asyncDoAfterLeaf(it);  break;
				} break;
			}
			case "text":    this.#doAtText(it);               break;
			case "html":    this.#doAtRawHtml(it);            break;
			case "doctype": await this.#asyncDoAtDoctype(it); break;
			case "start":   await this.#asyncDoAtStart();     break;
			case "end":     this.#doAtEnd();                  break;
			default:        unreachable(at);
		}
	};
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



type LuxRendererPageRecord = Record<string, LuxComponent<object, undefined>>;

type LuxRendererCookedPageRecord = Record<string, string>;

const AlwaysEscapeInProps = {
	'"': "&quot;",
} as const satisfies LuxHtmlEscapes;

const AlwaysEscapeInText = {
	"<": "&lt;",
} as const satisfies LuxHtmlEscapes;


function escapeHtml(
	string:       string,
	replacements: Record<string, string>,
): string {
	return Text.replaceBy(Html.escapeLooseAmpersands(string), replacements);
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
			const tag = getTagName(node);
			return `<${tag}>...</${tag}>`;
		}
		/* node:coverage disable */
		default: {
			return unreachable(node);
		}
		/* node:coverage enable */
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


function drawChildrenShallowly(...children: LuxRenderable[]): string {
	return (
		children
		.map(drawChildShallowly)
		.map(it => it.trim())
		.filter(it => it !== "")
		.join("\n")
	);
}


function isWhitespaceChunk(chunk: LuxChunkInterface | undefined): boolean {
	const type = chunk?.type;
	return (
		type === "space"       ||
		type === "indentation" ||
		type === "newline"     ||
		type === "trueNewline"
	);
}


function isNewlineOrTrueNewlineChunk(
	chunk: LuxChunkInterface | undefined,
): boolean {
	const type = chunk?.type;
	return type === "newline" || type === "trueNewline";
}


function normalizeChunks(chunks: LuxChunkInterface[]): LuxChunkInterface[] {
	return (
		chunks
		.filter(chunk => !(
			chunk.type === "empty"
		))
		.filter((chunk, index, currentChunks) => !(
			chunk.type === "space" &&
			isWhitespaceChunk(currentChunks[index - 1])
		))
		.filter((chunk, index, currentChunks) => !(
			chunk.type === "space" &&
			isWhitespaceChunk(currentChunks[index + 1])
		))
		.filter((chunk, index, currentChunks) => !(
			chunk.type === "indentation" &&
			isNewlineOrTrueNewlineChunk(currentChunks[index + 1])
		))
		.filter((chunk, index, currentChunks) => !(
			chunk.type === "newline" &&
			isNewlineOrTrueNewlineChunk(currentChunks[index + 1])
		))
	);
}


function renderChunks(
	chunks:   LuxChunkInterface[],
	settings: LuxSettingsInterface,
): string {
	return new LuxRenderer(settings).renderChunks(chunks);
}


export async function render(
	children:  LuxChildren | Promise<LuxChildren>,
	settings?: Partial<LuxSettingsInterface>,
): Promise<string> {
	const awaitedChildren = await children;
	if (typeof awaitedChildren === "function") {
		// this would error anyway, but would produce a more cryptic
		// error message than if we bail early
		return Fail(LuxError.renderGotFunction({
			"fn":   awaitedChildren,
			"name": awaitedChildren.name,
		}));
	} else {
		const treehugger = new LuxTreehugger(settings);
		await treehugger.traverse(awaitedChildren);
		return treehugger.render();
	}
}


export async function renderSite(
	pages:     LuxRendererPageRecord,
	settings?: Partial<LuxSettingsInterface> | undefined,
): Promise<LuxRendererCookedPageRecord> {
	const $ = createElement;
	return Object.fromEntries<string>(
		await Promise.all(
			Object.entries<LuxComponent<AnyProps, undefined>>(pages)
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


class LuxRenderer {
	readonly #settings:      LuxSettings;
	readonly #escapeInText:  LuxHtmlEscapes;
	readonly #escapeInProps: LuxHtmlEscapes;

	constructor(settings: LuxSettingsInterface) {
		this.#settings = settings;
		this.#escapeInText = {
			...this.#settings.additionalEscapes,
			...AlwaysEscapeInText,
		};
		this.#escapeInProps = {
			...this.#settings.additionalEscapes,
			...AlwaysEscapeInProps,
		};
	}


	drawNewline(): string {
		return this.#settings.newlineString;
	}


	drawIndentation(chunk: LuxChunkInterface<"indentation">): string {
		const indentationString = this.#settings.indentationString;
		return indentationString.repeat(chunk.level);
	}


	drawText(chunk: LuxChunkInterface<"text">): string {
		return escapeHtml(chunk.text, this.#escapeInText);
	}


	drawRawText(chunk: LuxChunkInterface<"rawText">): string {
		return chunk.text;
	}


	drawDoctype(chunk: LuxChunkInterface<"doctype">): string {
		const zoDoctype = (
			this.#settings.allCapsDoctype ?
			"DOCTYPE" :
			"doctype"
		);
		return `<!${zoDoctype} ${chunk.doctype}>`;
	}


	drawCommentStart(): string {
		return "<!--";
	}


	drawCommentEnd(): string {
		return "-->";
	}


	drawOpeningTagStart(
		chunk: LuxChunkInterface<"openingTagStart">,
	): string {
		return `<${chunk.tag}`;
	}


	drawClosingTagStart(
		chunk: LuxChunkInterface<"closingTagStart">,
	): string {
		return `</${chunk.tag}`;
	}


	drawNonVoidTagEnd(): string {
		return ">";
	}


	drawVoidTagEnd(): string {
		return this.#settings.htmlVoidTrailingSlash ? "/>" : ">";
	}


	drawBooleanProp(chunk: LuxChunkInterface<"booleanProp">): string {
		return chunk.propName;
	}


	drawFullPropStart(chunk: LuxChunkInterface<"fullPropStart">): string {
		return `${chunk.propName}="`;
	}


	drawFullPropValue(chunk: LuxChunkInterface<"fullPropValue">): string {
		return escapeHtml(chunk.propValue, this.#escapeInProps);
	}


	drawFullPropEnd(): string {
		return "\"";
	}


	renderChunk(chunk: LuxChunkInterface): string {
		switch (chunk.type) {
			case "text":            return this.drawText(chunk);
			case "newline":         return this.drawNewline();
			case "indentation":     return this.drawIndentation(chunk);
			case "space":           return " ";
			case "trueNewline":     return this.drawNewline();
			case "openingTagStart": return this.drawOpeningTagStart(chunk);
			case "closingTagStart": return this.drawClosingTagStart(chunk);
			case "nonVoidTagEnd":   return this.drawNonVoidTagEnd();
			case "voidTagEnd":      return this.drawVoidTagEnd();
			case "fullPropStart":   return this.drawFullPropStart(chunk);
			case "fullPropValue":   return this.drawFullPropValue(chunk);
			case "fullPropEnd":     return this.drawFullPropEnd();
			case "booleanProp":     return this.drawBooleanProp(chunk);
			case "commentStart":    return this.drawCommentStart();
			case "commentEnd":      return this.drawCommentEnd();
			case "doctype":         return this.drawDoctype(chunk);
			case "rawText":         return this.drawRawText(chunk);
			case "empty":           return "";
			default:                return unreachable(chunk);
		}
	}


	renderChunks(chunks: LuxChunkInterface[]): string {
		return normalizeChunks(chunks).reduce<string>((state, chunk) => (
			state + this.renderChunk(chunk)
		), "");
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
	Nullish<object> | void extends T ?
	(details?: T) => LuxError :
	(details:  T) => LuxError
);

type LuxParadoxOf<T extends Details> = (
	Nullish<object> | void extends T ?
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
	/* node:coverage disable */
	return function self(details) {
		return new LuxParadox(self, message, details);
	};
	/* node:coverage enable */
}


class LuxErrorOrParadox extends Error {
	readonly code:    string | undefined;
	readonly details: Details;

	constructor(
		fn:       AnyFunction,
		message:  string,
		details?: Details,
	) {
		const formattedMessage = Display.format(message, details ?? undefined);
		super(formattedMessage);
		const me = this.constructor;
		const entries: [string, unknown][] = Object.entries(me);
		const code   = entries.find(([, value]) => value === fn)?.[0];
		this.code    = code;
		this.details = details;
		this.message = formattedMessage;
		this.name    = `${me.name} (${code})`;
	}
}


class LuxError extends LuxErrorOrParadox {
	static annotationWrongType: LuxErrorOf<{
		"tag":   string;
		"type":  string;
		"value": unknown;
	}> = luxErrorOf(
		"an '_' directive on element <{{tag}}/> was set to " +
		"something other than undefined, null, a boolean, a string, " +
		"or an iterable of the above; found type: {{type|d}}. " +
		"the exact value was: {{value|d}}",
	);


	static childrenInDoctype: LuxErrorOf<{
		"shallowChildren": string;
	}> = luxErrorOf(
		"children were found in a doctype node, " +
		"which may not contain children.\n" +
		"the following child (and possibly others) " +
		"would have been rendered:\n" +
		"<>\n" +
		"{{shallowChild|S}}\n" +
		"</>"
	);


	static childrenInVoid: LuxErrorOf<{
		"shallowChild": string;
		"tag":          string;
	}> = luxErrorOf(
		"children were found in the element <{{tag}}/>, " +
		"but it is an HTML void element.\n" +
		"the following child (and possibly others) " +
		"would have been rendered:\n" +
		"<{{tag}}>\n" +
		"{{shallowChild|S}}\n" +
		"</{{tag}}>",
	);


	static classListWrongType: LuxErrorOf<{
		"tag":   string;
		"type":  string;
		"value": unknown;
	}> = luxErrorOf(
		"a 'class:list' directive on element <{{tag}}/> was set to " +
		"something other than undefined, null, a boolean, a string, " +
		"a plain JavaScript object, or an iterable of the above; " +
		"found type: {{type|d}}. the exact value was: {{value|d}}",
	);


	static componentReturnedUndefined: LuxErrorOf<{
		"tag": string;
		"lux": LuxComponentKernelInterface;
		"fn":  AnyFunction;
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


	static contextNotProvided: LuxErrorOf<{
		"contextName": string;
	}> = luxErrorOf(
		"context {{contextName|d}} was accessed in a component that " +
		"wasn't located inside a provider for the context",
	);


	static createElementWrongTypes: LuxErrorOf<{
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


	static functionOutsideVirtualChildren: LuxErrorOf<{
		"fn": AnyFunction;
	}> = luxErrorOf(
		"{{fn|d}} (a function) was found on the surface level of the " +
		"node tree. functions are only allowed as children of " +
		"custom components that consume them, and may not leak " +
		"to the top level.\n" +
		"source code of the function:\n" +
		"```\n" +
		"{{fn|S}}\n" +
		"```\n" +
		"hint: if this function is a component, make sure you are " +
		"embedding it into the JSX tree as a JSX element " +
		"(`<Component/>`, not `Component`)",
	);


	static htmlSpecificNodeInTextMode: LuxErrorOf<{
		"shallowNode": string;
	}> = luxErrorOf(
		"an HTML-specific element (HTML element, comment node, or " +
		"doctype node) was found in the node tree, but luxscript is " +
		"running in text mode, which disallows HTML-specific elements. " +
		"the following node would have been rendered:\n" +
		"{{shallowNode|s}}",
	);


	static invalidComment: LuxErrorOf<{
		"contents": string;
	}> = luxErrorOf(
		"found invalid comment contents, containing forbidden substrings " +
		"that look like comment node delimiters:\n" +
		"```\n" +
		"{{contents|S}}\n" +
		"```\n" +
		"hint: HTML5 disallows comments from starting with `>` or `->`, " +
		"ending with `<!-`, or containing `<!--`, `-->`, or `--!>`",
	);


	static invalidDoctype: LuxErrorOf<{
		"doctype": string;
	}> = luxErrorOf(
		"found invalid doctype declaration, not a case variant of 'html':\n" +
		"```\n" +
		"{{doctype|S}}\n" +
		"```\n" +
		"hint: HTML5 only allows case variants of 'html' as the doctype",
	);


	static invalidPropName: LuxErrorOf<{
		"name": string;
		"tag":  string;
	}> = luxErrorOf(
		"an invalid attribute name {{name|d}} was found on " +
		"element <{{tag}}/>. attribute names must be non-empty and " +
		"may not contain certain characters such as `/`, `=`, or `>`",
	);


	static invalidRawText: LuxErrorOf<{
		"contents": string;
		"tag":      string;
	}> = luxErrorOf(
		"found invalid contents of an HTML raw text or escapable raw text " +
		"element <{{tag}}>, containing a forbidden substring " +
		"that looks like an end tag for the element:\n" +
		"```\n" +
		"{{contents|S}}\n" +
		"```",
	);


	static invalidResolvedName: LuxErrorOf<{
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


	static invalidTagName: LuxErrorOf<{
		"tag": string;
	}> = luxErrorOf(
		"an element with an invalid tag name {{tag|d}} was found. " +
		"tag names must be non-empty and may not contain certain " +
		"characters such as `/` or `>`",
	);


	static multipleIds: LuxErrorOf<{
		"annotation": LuxAnnotationLike;
	}> = luxErrorOf(
		"an annotation may only have at most 1 ID, but " +
		"multiple IDs were found inside of " +
		"annotation {{annotation|d}}",
	);


	static nonPrimitiveChildrenInComment: LuxErrorOf<{
		"shallowChild": string;
	}> = luxErrorOf(
		"a non-empty, non-primitive element was found among the children " +
		"of a comment node. currently, comment nodes may only contain " +
		"primitives or empty children (undefined, null, booleans) " +
		"as children.\n" +
		"the following child (and possibly others) " +
		"would have been rendered:\n" +
		"<>\n" +
		"{{shallowChild|S}}\n" +
		"</>",
	);


	static nonPrimitiveChildrenInRawText: LuxErrorOf<{
		"shallowChild": string;
		"tag":          string;
	}> = luxErrorOf(
		"a non-empty, non-primitive element was found among the children " +
		"of the element <{{tag}}>, but it is a raw text or " +
		"escapable raw text element. currently, such elements may only " +
		"contain primitives or empty children (undefined, null, booleans) " +
		"as children.\n" +
		"the following child (and possibly others) " +
		"would have been rendered:\n" +
		"<>\n" +
		"{{shallowChild|S}}\n" +
		"</>",
	);


	static notEnoughParents: LuxErrorOf<{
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


	static picoparserDidntFindTag: LuxErrorOf<{
		"componentSet": Set<string>;
		"tag":          string;
	}> = luxErrorOf(
		"Picoparser encountered a tag named <{{tag}}/> " +
		"that was not found in the component record.\n" +
		"the set of components was {{componentSet|d}}",
	);


	static picoparserInconsistentName: LuxErrorOf<{
		"opening": string;
		"closing": string;
	}> = luxErrorOf(
		"Picoparser encountered a node whose opening tag was " +
		"<{{opening}}>, but whose closing tag was </{{closing}}>. " +
		"the opening and closing tags must either match, or else one " +
		"of them must be the empty string",
	);


	static picoparserParseError: LuxErrorOf<{
		"error": object;
		"input": string;
	}> = luxErrorOf(
		"Picoparser failed to parse an input string.\n" +
		"parse error details: {{error|d}}.\n" +
		"the string Picoparser tried to parse: {{input|d}}",
	);


	static picoparserUnmatchedClosingTag: LuxErrorOf<{
		"closing": string;
	}> = luxErrorOf(
		"Picoparser encountered a closing tag </{{closing}}> " +
		"with no matching opening tag",
	);


	static picoparserUnmatchedOpeningTag: LuxErrorOf<{
		"opening": string;
	}> = luxErrorOf(
		"Picoparser encountered an opening tag <{{opening}}> " +
		"with no matching closing tag",
	);


	static primitivePropWrongType: LuxErrorOf<{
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


	static renderGotFunction: LuxErrorOf<{
		"fn":   AnyFunction;
		"name": string;
	}> = luxErrorOf(
		"attempt to pass a function called '{{name}}' " +
		"to Renderer.render(), when it only accepts JSX trees. " +
		"this would fail to render, since functions are only permitted " +
		"in JSX trees as the children of custom components " +
		"that consume them.\n" +
		"hint: is this a nullary component? if so, pass it as a JSX node: " +
		"`Renderer.render(<Component/>)`, " +
		"not `Renderer.render(Component)`.\n" +
		"source code of the function:\n" +
		"```\n" +
		"{{fn|S}}\n" +
		"```",
	);


	static settingsWrongType: LuxErrorOf<{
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


	static styleSetHasNonPrimitive: LuxErrorOf<{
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


	static styleSetWrongType: LuxErrorOf<{
		"tag":   string;
		"type":  string;
		"value": unknown;
	}> = luxErrorOf(
		"a 'style:set' directive on element <{{tag}}/> was set to " +
		"something other than undefined, null, a boolean, " +
		"or a plain JavaScript object; found type: {{type|d}}. " +
		"the exact value was: {{value|d}}",
	);


	static traversedChildWrongType: LuxErrorOf<{
		"child": unknown;
		"type":  string;
	}> = luxErrorOf(
		"while traversing nodes of a node tree, a child with a wrong type " +
		"was found; expected primitive (undefined, null, boolean, string, " +
		"number, bigint), another node, or an array or promise of the " +
		"above; found type {{type|d}}. the exact value found was " +
		"{{child|d}}.",
	);
}


class LuxParadox extends LuxErrorOrParadox {
	static asymmetricContexts: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with contexts internally! " +
		"a context was popped more often than it was pushed.",
	);


	static asymmetricHtmlModeList: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the Traverser class internally! " +
		"an HTML mode list was popped more often than it was pushed.",
	);


	static asymmetricIndentation: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the Renderer class internally! " +
		"the indentation level went down more often than it went up.",
	);


	static asymmetricParentChain: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the Traverser class internally! " +
		"a parent chain was popped more often than it was pushed.",
	);


	static createElementNullProps: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the element factory internally! " +
		"one of two equal copies of the second argument is apparently " +
		"nullish, while the other isn't.",
	);


	static impossibleResolvandName: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with directives name resolution internally! " +
		"a placeholder slot was found in the second traversal through a " +
		"resolvand name, but not in the first traversal.",
	);


	static picoparserImpossibleTag: LuxParadoxOf<void> = luxParadoxOf(
		"something is wrong with the Picoparser internally! " +
		"we just searched for a closing tag token and found one, but " +
		"apparently it wasn't a closing tag token the next time we looked.",
	);
}
