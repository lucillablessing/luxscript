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
              LuxPartialSettingsInterface,
              LuxPrimitiveChild,
              LuxPureProps,
              LuxRenderable,
              LuxTraverserCallback,
              LuxTraverserCallbackFrame,
              Prop,
              Props,
              PropsOf,
              TagName }                    from "./lux.ts";
import      * as Lux                       from "./lux.ts";
import type * as LuxTypes                  from "./helpers/types.ts";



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
	LuxPartialSettingsInterface as Settings,
	TagName                     as TagName,
	LuxTraverserCallback        as TraverserCallback,
	LuxTraverserCallbackFrame   as TraverserCallbackFrame,
	LuxTypes                    as Types,
};


export const {
	createElement: $,
	LuxTraverser:  Traverser,
	anonymous:     anonymous,
	createContext: createContext,
	createElement: createElement,
	forward:       forward,
	unsafe:        unsafe,
} = Lux;


/**
 * Functions for working with luxscript child nodes.
 *
 * @namespace
 * @see {@link tutorial/03-passing-children.md}
 */
export const Children = {
	/**
	 * Tests if a child is ‘empty’ (would render to nothing) without
	 * inspecting its interior: returns true for `undefined`, `null`,
	 * booleans, and the empty string, but not for `<></>` or function
	 * components that return `null`.
	 *
	 * @param it The child to test for emptiness.
	 * @returns Whether it's empty.
	 */
	isEmpty:              Lux.childIsEmpty,
	/**
	 * Tests if a child is ‘dempty’ (not empty): returns the negation of what
	 * {@link Children.isEmpty} would return.
	 *
	 * @param it The child to test for emptiness.
	 * @returns Whether it's not empty.
	 */
	isDempty:             Lux.childIsDempty,
	/**
	 * Tests if a child is ‘primitive’: returns true for `undefined`, `null`,
	 * booleans, strings, numbers, bigints, and raw HTML strings; otherwise
	 * returns false.
	 *
	 * @param it The child to test for primitiveness.
	 * @returns Whether it's primitive.
	 */
	isPrimitive:          Lux.childIsPrimitive,
	/**
	 * Tests if a child is not ‘primitive’: returns the negation of what
	 * {@link Children.isPrimitive} would return.
	 *
	 * @param it The child to test for primitiveness.
	 * @returns Whether it's not primitive.
	 */
	isNotPrimitive:       Lux.childIsNotPrimitive,
	/**
	 * Converts a nested array structure of children to a single-depth array.
	 * Only works if all children are ‘resolved’ (not Promises); you probably
	 * want {@link Children.toAwaitedArray} instead, which works with a nested
	 * array-promise structure.
	 *
	 * @param children The nested array structure to be flattened.
	 * @returns A single-depth array of children.
	 */
	toArray:              Lux.childrenToArray,
	/**
	 * Converts a nested array structure of children to a single-depth array
	 * and additionally filters out ‘empty’ children by the definition of
	 * {@link Children.isEmpty}. Only works if all children are ‘resolved’
	 * (not Promises); you probably want {@link Children.demptyToAwaitedArray}
	 * instead, which works with a nested array-promise structure.
	 *
	 * @param children The nested array structure to be flattened and filtered.
	 * @returns A single-depth array of non-empty children.
	 */
	demptyToArray:        Lux.demptyChildrenToArray,
	/**
	 * Converts a nested array-promise structure of children to a single
	 * promise of a single-depth array.
	 *
	 * @param children The nested array-promise structure to be flattened.
	 * @returns Promise that resolves to a single-depth array of children.
	 */
	toAwaitedArray:       Lux.childrenToAwaitedArray,
	/**
	 * Converts a nested array-promise structure of children to a single
	 * promise of a single-depth array and additionally filters out ‘empty’
	 * children by the definition of {@link Children.isEmpty}.
	 *
	 * @param children The nested array-promise structure to be flattened and
	 * filtered.
	 * @returns Promise that resolves to a single-depth array of non-empty
	 * children.
	 */
	demptyToAwaitedArray: Lux.demptyChildrenToAwaitedArray,
} as const;


/**
 * Functions for working with luxscript directives.
 *
 * @namespace
 * @see {@link tutorial/04-directives.md}
 */
export const Directives = {
	/**
	 * Converts a directives object (which may be null or undefined) to have a
	 * different ‘annotation’ (the `_` directive) by replacing the existing
	 * annotation entirely with a new one. Returns a new directives object.
	 *
	 * @param directives The original directives object.
	 * @param annotation New value for the annotation.
	 * @returns The directives object with the annotation replaced.
	 */
	withAnnotation:     Lux.withAnnotation,
	/**
	 * Converts a directives object (which may be null or undefined) to have a
	 * different ‘annotation’ (the `_` directive) by ‘appending’ onto the
	 * existing annotation, if any, making a new annotation with the combined
	 * effects of both. Returns a new directives object.
	 *
	 * @param directives The original directives object.
	 * @param annotation New value for the annotation.
	 * @returns The directives object with the annotation appended.
	 */
	withAnnotationPlus: Lux.withAnnotationPlus,
	/**
	 * Converts a directives object (which may be null or undefined) to have a
	 * different `class:list` directive by replacing the existing value
	 * entirely with a new one. Returns a new directives object.
	 *
	 * @param directives The original directives object.
	 * @param classList New value for the `class:list` directive.
	 * @returns The directives object with the `class:list` directive replaced.
	 */
	withClasses:        Lux.withClasses,
	/**
	 * Converts a directives object (which may be null or undefined) to have a
	 * different `class:list` directive by ‘appending’ onto the existing value,
	 * if any, making a new `class:list` with the combined effects of both.
	 * Returns a new directives object.
	 *
	 * @param directives The original directives object.
	 * @param classList New value for the `class:list` directive.
	 * @returns The directives object with the `class:list` directive appended.
	 */
	withClassesPlus:    Lux.withClassesPlus,
	/**
	 * Converts a directives object (which may be null or undefined) to have a
	 * different `style:set` directive by replacing the existing value
	 * entirely with a new one. Returns a new directives object.
	 *
	 * @param directives The original directives object.
	 * @param styleSet New value for the `style:set` directive.
	 * @returns The directives object with the `style:set` directive replaced.
	 */
	withStyles:         Lux.withStyles,
	/**
	 * Converts a directives object (which may be null or undefined) to have a
	 * different `style:set` directive by ‘appending’ onto the existing value,
	 * if any, making a new `style:set` with the combined effects of both.
	 * Returns a new directives object.
	 *
	 * @param directives The original directives object.
	 * @param styleSet New value for the `style:set` directive.
	 * @returns The directives object with the `style:set` directive appended.
	 */
	withStylesPlus:     Lux.withStylesPlus,
} as const;


/**
 * Getters for the parts of a luxscript node.
 *
 * @namespace
 * @see {@link tutorial/15-the-traverser-class.md}
 */
export const Node = {
	/**
	 * Get the ‘tag’ of a node, defined as the HTML tag name (a string) for
	 * HTML elements, the defining function for function component nodes, and
	 * an empty string otherwise. Returns either a string or a function.
	 *
	 * Prefer this function over {@link Node.tagName} for checking identity of
	 * a function component node, as it prevents false positives from other
	 * components with the same name.
	 *
	 * @param node The node to inspect.
	 * @returns Its tag.
	 */
	tag:        Lux.getTag,
	/**
	 * Get the ‘tag name’ of a node, defined as the HTML tag name (a string)
	 * for HTML elements, the function's `name` property for function component
	 * nodes, and an empty string otherwise. Always returns a string.
	 *
	 * Prefer {@link Node.tag} over this function for checking identity of a
	 * function component node, as it prevents false positives from other
	 * components with the same name.
	 *
	 * @param node The node to inspect.
	 * @returns Its tag name.
	 */
	tagName:    Lux.getTagName,
	/**
	 * Get the ‘props’ of a node, which are a plain object of all key-value
	 * pairs passed to it in JSX, excluding directives and excluding the
	 * special `$$` prop. If such an object is empty, this function may
	 * return `null` or `undefined` instead. For nodes other than HTML elements
	 * or function components, it always returns `undefined`.
	 *
	 * @param node The node to inspect.
	 * @returns Its object of props, or `null` or `undefined`.
	 */
	props:      Lux.getProps,
	/**
	 * Get the directives of a node, which are a plain object of all key-value
	 * pairs corresponding to directives passed to it in JSX. If such an object
	 * is empty, this function may return `null` or `undefined` instead. For
	 * nodes that cannot have directives, it always returns `undefined`.
	 *
	 * @param node The node to inspect.
	 * @returns Its object of directives, or `null` or `undefined`.
	 */
	directives: Lux.getDirectives,
	/**
	 * Get the children of a node, which are a single-depth array of all its
	 * child renderables. If such an array is empty, this function may return
	 * `undefined` instead. For nodes that cannot have children, it always
	 * returns `undefined`.
	 *
	 * @param node The node to inspect.
	 * @returns Its array of children, or `undefined`.
	 */
	children:   Lux.getChildren,
} as const;


/**
 * Functions for working with the Picoparser.
 *
 * @namespace
 * @see {@link tutorial/08-picoparser.md}
 */
export const Picoparser = {
	/**
	 * Create a Picoparser that recognizes a certain set of tag names and
	 * renders them as supplied components.
	 *
	 * The sole argument to this function must be a plain object whose keys
	 * are tag names and whose values are corresponding function components
	 * to be rendered. String ‘components’ (HTML nodes) are not allowed because
	 * of TypeScript limitations; use {@link forward} to make function
	 * components out of them and use them that way. The return value is a
	 * parser function, which can be given strings in a primitive XML-like
	 * syntax and returns Promises that resolve to the parsed luxscript node
	 * trees or reject if parsing was unsuccessful.
	 *
	 * @param components The plain object of allowed tag names and matching
	 * function components to render for them.
	 * @returns The parser function.
	 * @see {@link tutorial/08-picoparser.md}
	 */
	from: Lux.picoparserFrom,
} as const;


/**
 * Functions for rendering luxscript node trees to HTML strings.
 *
 * @namespace
 * @see {@link tutorial/10-render-functions.md}
 * @see {@link tutorial/11-renderer-settings.md}
 */
export const Renderer = {
	/**
	 * Renders a single piece of JSX to a string of HTML, optionally controlled
	 * by a settings object. Returns a Promise that resolves with the string if
	 * rendering was successful or rejects otherwise.
	 *
	 * Note that, in contrast to {@link Renderer.renderSite} and
	 * {@link Renderer.runSite}, this function accepts a *JSX tree*, not a
	 * function component (that is, it accepts `<Component/>`, not
	 * `Component`). It will detect if you invoke it incorrectly.
	 *
	 * @param jsx The piece of JSX to render.
	 * @param [settings] An optional settings object.
	 * @returns A Promise that resolves to a string of HTML.
	 */
	render:     Lux.render,
	/**
	 * Renders a plain object of key-value pairs, where the keys are arbitrary
	 * strings and the corresponding values are ‘nullary’ function components
	 * (ones that can be invoked with no props and no children). Returns a
	 * Promise that resolves with an object with the same keys mapped to
	 * corresponding strings of HTML if the rendering of every component was
	 * successful, or rejects otherwise.
	 *
	 * In contrast to {@link Renderer.render}, this function accepts function
	 * components, not JSX trees (`Component`, not `<Component/>`).
	 *
	 * @param site The object of key-value pairs to render.
	 * @param [settings] An optional settings object.
	 * @returns A Promise that resolves to an equally shaped object with
	 * strings of HTML in place of function components.
	 */
	renderSite: Lux.renderSite,
	/**
	 * Like {@link Renderer.renderSite}, renders a plain object of key-value
	 * pairs where the keys are arbitrary strings and the corresponding values
	 * are ‘nullary’ function components (ones that can be invoked with no
	 * props and no children). Instead of returning the rendered strings, it
	 * runs a callback for each of them, passing it the key as the first
	 * argument and the rendered string as the second argument. Returns a
	 * Promise that resolves with no value. This is intended for a top-level
	 * build script that writes said strings to files.
	 *
	 * Like {@link Renderer.renderSite}, and in contrast to
	 * {@link Renderer.render}, this function accepts function components, not
	 * JSX trees (`Component`, not `<Component/>`).
	 *
	 * @param site The object of key-value pairs to render.
	 * @param settings An optional settings object, or `undefined`.
	 * @param callback A `(key, value) => void | Promise<void>` callback
	 * invoked with each pair of key and rendered string value.
	 * @returns A Promise that resolves to void.
	 */
	runSite:    Lux.runSite,
} as const;


export * as default from "./exports.ts";
