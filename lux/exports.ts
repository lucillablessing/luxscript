import type { JSX,
              AnyProps,
              LuxAnnotationLike,
              LuxAsyncChildrenOfShape,
              LuxChildren,
              LuxChildrenOfShape,
              LuxComponent,
              LuxComponentIn,
              LuxComponentKernelInterface,
              LuxComponentOf,
              LuxComponentOut,
              LuxDeclareIntrinsicElements,
              LuxDirectivesLike,
              LuxForwardPipe,
              LuxForwardPipeIn,
              LuxForwardPipeOut,
              LuxIntrinsicElements,
              LuxNodeInterface,
              LuxPureProps,
              LuxRenderable,
              LuxSettingsInterface,
              LuxTraverserCallback,
              LuxTraverserCallbackFrame,
              Prop,
              Props,
              PropsOf,
              TagName }                    from "./lux.js";
import      * as Lux                       from "./lux.js";
import type * as LuxTypes                  from "./helpers/types.js";



const $key  = Lux.$key;  void $key;
const $with = Lux.$with; void $with;

export type {
	JSX                         as JSX,
	LuxAnnotationLike           as AnnotationType,
	AnyProps                    as AnyProps,
	LuxAsyncChildrenOfShape     as AsyncChildrenOfShape,
	LuxChildren                 as ChildrenType,
	LuxChildrenOfShape          as ChildrenOfShape,
	LuxComponent                as Component,
	LuxComponentIn              as ComponentIn,
	LuxComponentOf              as ComponentOf,
	LuxComponentOut             as ComponentOut,
	LuxDeclareIntrinsicElements as DeclareIntrinsicElements,
	LuxDirectivesLike           as DirectivesType,
	LuxForwardPipe              as ForwardPipe,
	LuxForwardPipeIn            as ForwardPipeIn,
	LuxForwardPipeOut           as ForwardPipeOut,
	LuxIntrinsicElements        as IntrinsicElements,
	LuxComponentKernelInterface as Kernel,
	LuxComponent                as Layout,
	LuxNodeInterface            as NodeType,
	LuxComponent                as Page,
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


export * as default from "./exports.js";
