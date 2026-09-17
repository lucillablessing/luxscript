import type { JSX,
              AnyProps,
              LuxAnnotationLike,
              LuxAsyncChildren,
              LuxAsyncChildrenOfShape,
              LuxComponent,
              LuxComponentIn,
              LuxComponentKernelInterface,
              LuxComponentOf,
              LuxComponentOut,
              LuxDeclareIntrinsicElements,
              LuxDirectivesLike,
              LuxEmptyChild,
              LuxForwardPipe,
              LuxForwardPipeIn,
              LuxForwardPipeOut,
              LuxIntrinsicElements,
              LuxNodeInterface,
              LuxPrimitiveChild,
              LuxPureProps,
              LuxRenderable,
              LuxSettingsInterface,
              LuxTraverserCallback,
              LuxTraverserCallbackFrame,
              Prop,
              Props,
              PropsOf,
              TagName }                    from "./lux.ts";
import      * as Lux                       from "./lux.ts";
import type * as LuxTypes                  from "./helpers/types.ts";



const $key  = Lux.$key;  void $key;
const $with = Lux.$with; void $with;

export type {
	JSX                         as JSX,
	LuxAnnotationLike           as AnnotationType,
	AnyProps                    as AnyProps,
	LuxAsyncChildrenOfShape     as ChildrenOfShape,
	LuxAsyncChildren            as ChildrenType,
	LuxComponent                as Component,
	LuxComponentIn              as ComponentIn,
	LuxComponentOf              as ComponentOf,
	LuxComponentOut             as ComponentOut,
	LuxDeclareIntrinsicElements as DeclareIntrinsicElements,
	LuxDirectivesLike           as DirectivesType,
	LuxEmptyChild               as EmptyChild,
	LuxForwardPipe              as ForwardPipe,
	LuxForwardPipeIn            as ForwardPipeIn,
	LuxForwardPipeOut           as ForwardPipeOut,
	LuxIntrinsicElements        as IntrinsicElements,
	LuxComponentKernelInterface as Kernel,
	LuxComponent                as Layout,
	LuxNodeInterface            as NodeType,
	LuxComponent                as Page,
	LuxPrimitiveChild           as PrimitiveChild,
	Prop                        as Prop,
	Props                       as Props,
	PropsOf                     as PropsOf,
	LuxPureProps                as Pure,
	LuxRenderable               as Renderable,
	LuxSettingsInterface        as Settings,
	TagName                     as TagName,
	LuxTraverserCallback        as TraverserCallback,
	LuxTraverserCallbackFrame   as TraverserCallbackFrame,
	LuxTypes                    as Types,
};


export const {
	$:             $,
	$fragment:     $fragment,
	$comment:      $comment,
	$context:      $context,
	$doctype:      $doctype,
	LuxTraverser:  Traverser,
	anonymous:     anonymous,
	createContext: createContext,
	createElement: createElement,
	forward:       forward,
	unsafe:        unsafe,
} = Lux;


export const Children = {
	isEmpty:              Lux.childIsEmpty,
	isDempty:             Lux.childIsDempty,
	isPrimitive:          Lux.childIsPrimitive,
	isNotPrimitive:       Lux.childIsNotPrimitive,
	toArray:              Lux.childrenToArray,
	demptyToArray:        Lux.demptyChildrenToArray,
	toAwaitedArray:       Lux.childrenToAwaitedArray,
	demptyToAwaitedArray: Lux.demptyChildrenToAwaitedArray,
} as const;


export const Directives = {
	withAnnotation:     Lux.withAnnotation,
	withAnnotationPlus: Lux.withAnnotationPlus,
	withClasses:        Lux.withClasses,
	withClassesPlus:    Lux.withClassesPlus,
	withStyles:         Lux.withStyles,
	withStylesPlus:     Lux.withStylesPlus,
} as const;


export const Node = {
	tag:        Lux.getTag,
	props:      Lux.getProps,
	directives: Lux.getDirectives,
	children:   Lux.getChildren,
} as const;


export const Picoparser = {
	from: Lux.picoparserFrom,
} as const;


export const Renderer = {
	render:     Lux.render,
	renderSite: Lux.renderSite,
	runSite:    Lux.runSite,
} as const;


export * as default from "./exports.ts";
