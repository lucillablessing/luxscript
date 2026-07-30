import * as Lux      from "./lux.ts";
import * as LuxTypes from "./helpers/types.ts";



export import AnyProps                 = Lux.AnyProps;
export import Component                = Lux.LuxComponent;
export import ComponentIn              = Lux.LuxComponentIn;
export import ComponentOf              = Lux.LuxComponentOf;
export import ComponentOut             = Lux.LuxComponentOut;
export import DeclareIntrinsicElements = Lux.LuxDeclareIntrinsicElements;
export import ForwardPipe              = Lux.LuxForwardPipe;
export import ForwardPipeIn            = Lux.LuxForwardPipeIn;
export import ForwardPipeOut           = Lux.LuxForwardPipeOut;
export import IntrinsicElements        = Lux.LuxIntrinsicElements;
export import Layout                   = Lux.LuxComponent;
export import NodeType                 = Lux.LuxNodeInterface;
export import Page                     = Lux.LuxComponent;
export import Prop                     = Lux.Prop;
export import Props                    = Lux.Props;
export import PropsOf                  = Lux.PropsOf;
export import Pure                     = Lux.LuxPureProps;
export import Renderable               = Lux.LuxRenderable;
export import TagName                  = Lux.TagName;
export import TraverserCallback        = Lux.LuxTraverserCallback;
export import TraverserCallbackFrame   = Lux.LuxTraverserCallbackFrame;
export import JSX                      = Lux.JSX;


export const {
	$:             $,
	$fragment:     $fragment,
	$comment:      $comment,
	$context:      $context,
	$doctype:      $doctype,
	$key:          $key,
	$with:         $with,
	LuxTraverser:  Traverser,
	anonymous:     anonymous,
	createContext: createContext,
	createElement: createElement,
	forward:       forward,
	unsafe:        unsafe,
} = Lux;


export namespace Children {
	export const {
		childIsEmpty:          isEmpty,
		childIsDempty:         isDempty,
		childIsPrimitive:      isPrimitive,
		childIsDprimitive:     isDprimitive,
		childrenAllEmpty:      allEmpty,
		childrenAllPrimitive:  allPrimitive,
		childrenToArray:       toArray,
		demptyChildrenToArray: demptyToArray,
		childrenFilterDempty:  filterDempty,
		flatChildren:          flat,
		flatDemptyChildren:    flatDempty,
		joinChildren:          join,
	} = Lux;
}


export namespace Directives {
	export const {
		withAnnotation,
		withAnnotationReplacedBy,
		withClasses,
		withClassesReplacedBy,
		withStyles,
		withStylesReplacedBy,
	} = Lux;
}


export namespace Node {
	export const {
		getTag,
		getProps,
		getDirectives,
		getChildren,
	} = Lux;
}


export namespace Picoparser {
	export const {
		picoparserFrom: from,
	} = Lux;
}


export namespace Renderer {
	export const {
		render,
		renderSite,
		runSite,
	} = Lux;
}


export namespace Types {
	export import Add                 = LuxTypes.Add;
	export import AddOptional         = LuxTypes.AddOptional;
	export import AllKeysFrom         = LuxTypes.AllKeysFrom;
	export import AllKeysOf           = LuxTypes.AllKeysOf;
	export import AssertExtends       = LuxTypes.AssertExtends;
	export import FunctionOf          = LuxTypes.FunctionOf;
	export import GetWithFallback     = LuxTypes.GetWithFallback;
	export import Head                = LuxTypes.Head;
	export import Id                  = LuxTypes.Id;
	export import Merge               = LuxTypes.Merge;
	export import Nullish             = LuxTypes.Nullish;
	export import OptionalKeys        = LuxTypes.OptionalKeys;
	export import PartialExcept       = LuxTypes.PartialExcept;
	export import PartialIn           = LuxTypes.PartialIn;
	export import PartialRecord       = LuxTypes.PartialRecord;
	export import Replace             = LuxTypes.Replace;
	export import ReplaceIndex        = LuxTypes.ReplaceIndex;
	export import ReplaceKey          = LuxTypes.ReplaceKey;
	export import ReplaceKeys         = LuxTypes.ReplaceKeys;
	export import ReplaceParameter    = LuxTypes.ReplaceParameter;
	export import ReplaceWithOptional = LuxTypes.ReplaceWithOptional;
	export import RequiredKeys        = LuxTypes.RequiredKeys;
	export import SomeKeysFrom        = LuxTypes.SomeKeysFrom;
	export import SomeKeysOf          = LuxTypes.SomeKeysOf;
	export import Tail                = LuxTypes.Tail;
	export import Undepartial         = LuxTypes.Undepartial;
	export import UndepartialExcept   = LuxTypes.UndepartialExcept;
	export import UndepartialIn       = LuxTypes.UndepartialIn;
	export import UndepartialRecord   = LuxTypes.UndepartialRecord;
	export import Values              = LuxTypes.Values;
}
