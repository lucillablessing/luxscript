import {

         parseXml,
         XmlElement,
         XmlText }               from "@rgrove/parse-xml";
import { Fail,
         Ok,
         cached,
         panic,
         typeOf }                from "./helpers/misc.js";
import {











         unreachable }           from "./helpers/types.js";
import * as Compare              from "./helpers/compare.js";
import * as Display              from "./helpers/display.js";
import * as Html                 from "./helpers/html.js";
import * as Iterable             from "./helpers/iterable.js";
import * as List                 from "./helpers/list.js";
import * as Record               from "./helpers/record.js";
import * as Schema               from "./helpers/schema.js";
import * as Text                 from "./helpers/text.js";



/*╶───────────────────────────────────────────╴*\
│                                               │
│        %%%%%    %%%%    %%%%%    %%%%%%       │
│       %%       %%  %%   %%  %%   %%           │
│       %%       %%  %%   %%%%%    %%%%%        │
│       %%       %%  %%   %%  %%   %%           │
│        %%%%%    %%%%    %%  %%   %%%%%%       │
│                                               │
\*╶───────────────────────────────────────────╴*/





































































































































































































/*╶──────────────────────────────────────────────────────────────────────╴*\
│                                                                          │
│       %%%%%%    %%%%     %%%%%   %%%%%%    %%%%    %%%%%    %%  %%       │
│       %%       %%  %%   %%         %%     %%  %%   %%  %%    %%%%        │
│       %%%%%    %%%%%%   %%         %%     %%  %%   %%%%%      %%         │
│       %%       %%  %%   %%         %%     %%  %%   %%  %%     %%         │
│       %%       %%  %%    %%%%%     %%      %%%%    %%  %%     %%         │
│                                                                          │
\*╶──────────────────────────────────────────────────────────────────────╴*/



export const $commentKey                 = Symbol("$comment");
export const $fragmentKey                = Symbol("$fragment");
export const $doctypeKey                 = Symbol("$doctype");
export const $contextKey                 = Symbol("$context");

export const $key                 = Symbol("$key");
export const $with                = Symbol("$with");




































































export const $comment = {
	[$key]: $commentKey,
}                                 ;

export const $fragment = {
	[$key]: $fragmentKey,
}                                 ;

export const $doctype = (it                     ) => ({
	[$key]:  $doctypeKey,
	[$with]: it,
}                                 );

export const $context = (it                           ) => ({
	[$key]:  $contextKey,
	[$with]: it,
}                                 );


async function createPrimitiveElement(

  ...inputs



 )                            {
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


async function createVirtualElement(


  ...inputs



 )                            {
	const alsoInputs


   = inputs;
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
				props:      cleanseDirectives   (props),
			})
		)
	);
}


export function createElement(


  ...inputs                        )                            {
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



export function getTag(node                  )         {
	return (
		node.type === "atomic"  ? node.inner.tag :
		node.type === "virtual" ? node.inner(it => it.tag.name) :
		""
	);
}


export function getProps(node                  )                  {
	return (
		node.type === "atomic"  ? node.inner.props :
		node.type === "virtual" ? node.inner(it => it.props) :
		undefined
	);
}


export function getDirectives(node                  )                    {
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
	node                  ,
)                              {
	return (
		node.type === "comment"  ||
		node.type === "fragment" ||
		node.type === "atomic"   ||
		node.type === "context"   ? node.inner.children :
		node.type === "virtual"   ? node.inner(it => it.children) :
		undefined
	);
}


export function anonymous                    (fn   )    {
	return fn;
}


function rawHtml(string        )                 {
	return new LuxRawHtmlNode({ content: string });
}


export function unsafe   (block                             )    {
	return block(rawHtml);
}


function run(
	id          ,
	node                  ,
)                                             {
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


export class LuxRawHtmlNode                                     {
	         type = "html";
	         inner                              ;

	constructor(inner                         ) {
		this.inner = inner;
	}
}


export class LuxDoctypeNode                                        {
	         type = "doctype";
	         inner                              ;

	constructor(inner                         ) {
		this.inner = inner;
	}
}


export class LuxCommentNode                                        {
	         type = "comment";
	         inner                              ;

	constructor(inner                         ) {
		this.inner = inner;
	}
}


export class LuxFragmentNode                                         {
	         type = "fragment";
	         inner                               ;

	constructor(inner                          ) {
		this.inner = inner;
	}
}


export class LuxContextNode                                        {
	         type = "context";
	         inner                              ;

	constructor(inner                         ) {
		this.inner = inner;
	}
}


export class LuxAtomicNode                                       {
	         type = "atomic";
	         inner                             ;

	constructor(inner                        ) {
		this.inner = inner;
	}
}


export class LuxVirtualNode


                                         {
	         type = "virtual";
	         inner                                ;

	constructor(inner                                    ) {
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



const AnnotationSigils = ["~", "=", "|", "^", "<", ">", "$"]         ;

const AnnotationPlaceholderCharacters = ["&", "*", "+"]         ;

const AnnotationBannedCharacters = [
	...AnnotationSigils,
	...AnnotationPlaceholderCharacters,
]         ;



























const SigilMeanings                                           = {
	"~": { "layout": "inline" },
	"=": { "layout": "inlineBlock" },
	"|": { "layout": "block" },
	"^": { "attributes": "spacious" },
	"<": { "left": true },
	">": { "right": true },
	"$": { "newline": true },
}                                                                     ;

const AnnotationSegmentBorderRegex = /(?<!^)(?=[#.])/;


function annotationFrom(
	source                   ,
)                            {
	return (
		source == null             ? [] :
		source === false           ? [] :
		source === true            ? [".&"] :
		typeof source === "string" ? source.trim().split(/\s+/) :
		[...source].flatMap(annotationFrom)
	);
}


function desigilAnnotation(state


 )                         {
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
	annotation        ,
)                              {
	if (annotation === "") {
		return Ok({ "classes": [] });
	} else {
		return Iterable.promiseReduce                            (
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
	annotation        ,
)                               {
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
	source                   ,
)                               {
	return Iterable.promiseReduce                             (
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
















































const DirectivesSlotRegex = /[&*]\+*/;


export function withAnnotation(
	directives                      ,
	newAnnotation                   ,
)                {
	return { ...directives, [$annotation]: newAnnotation };
}


export function withAnnotationPlus(
	directives                      ,
	newAnnotation                   ,
)                {
	const annotation = directives?.[$annotation];
	return {
		...directives,
		[$annotation]: [annotation, newAnnotation],
	};
}


export function withClasses(
	directives                     ,
	newClassList                ,
)                {
	return { ...directives, [$classList]: newClassList };
}


export function withClassesPlus(
	directives                     ,
	newClassList                ,
)                {
	const classList = directives?.[$classList];
	return {
		...directives,
		[$classList]: [classList, newClassList],
	};
}


export function withStyles(
	directives                    ,
	newStyleSet                 ,
)                {
	return { ...directives, [$styleSet]: newStyleSet };
}


export function withStylesPlus(
	directives                    ,
	newStyleSet                 ,
)                {
	const styleSet = directives?.[$styleSet];
	return {
		...directives,
		[$styleSet]: mergeStyles(styleSet, newStyleSet),
	};
}


function classesFromObject(source        )                         {
	const sourceList                      = Object.entries(source);
	return (
		sourceList
		.filter(([, value]) => Boolean(value))
		.map(([key, ]) => key)
	);
}


function classesFromString(source        )                         {
	return source.trim().split(/\s+/);
}


async function classesFrom({
	source,
	tag,
}


 )                                  {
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
	classes                        ,
)                     {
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
	first                  ,
	second                 ,
)                  {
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
}


 )                  {
	const styleEntries                      = Object.entries(styles);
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
			Ok([key, String(value).trim()]         ) :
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
}


 )                           {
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


function cleanseDirectives                 (
	props                     ,
)                  {
	const {
		[$annotation]: annotation,
		[$classList]:  classList,
		[$styleSet]:   styleSet,
		...rest
	} = props;
	return rest;
}


function isolateDirectives(
	directives                   ,
)                          {
	return {
		[$annotation]: directives?.[$annotation],
		[$classList]:  directives?.[$classList],
		[$styleSet]:   directives?.[$styleSet],
	};
}


async function unpackDirectives({
	directives,
	tag,
}


 )                                 {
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
}



 )                  {
	const replacementsList = (
		await Iterable.promiseReduce                                     (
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
}





 )


   {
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








































export function childIsEmpty(it               )          {
	return it == null || typeof it === "boolean" || it === "";
}


export function childIsDempty(it               )          {
	return !childIsEmpty(it);
}


export function childIsPrimitive(it               )          {
	return (
		childIsEmpty(it) ||
		typeof it === "string" ||
		typeof it === "number" ||
		typeof it === "bigint" ||
		(typeof it === "object" && it?.type === "html")
	);
}


export function childIsNotPrimitive(it               )          {
	return !childIsPrimitive(it);
}


export function childrenToArray                         (
	children                       ,
)      {
	return (
		Array.isArray(children) ? children.flatMap(childrenToArray) :
		children != null        ? [children] :
		[]
	);
}


export function demptyChildrenToArray                         (
	children                       ,
)      {
	return childrenToArray(children).filter(childIsDempty);
}


export async function childrenToAwaitedArray                         (
	children                            ,
)               {
	const awaited = await children;
	return (
		Array.isArray(awaited) ?
		(await Promise.all(awaited.map(childrenToAwaitedArray))).flat() :
		awaited != null ?
		[awaited] :
		[]
	);
}


export async function demptyChildrenToAwaitedArray                         (
	children                            ,
)               {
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



;










;





;









;




;






export function forward(




	lux


  ,
	f                                   ,
)                                     {
	const preforwarded = [lux.props, lux.directives, lux.children]         ;
	const forwarded = f?.(...preforwarded) ?? preforwarded;
	const [newProps, newDirectives, newChildren] = forwarded;
	return [{ ...newDirectives, ...newProps }, newChildren];
}


class LuxComponentKernel


                                               {
	         __id              ;
	         name              ;
	         props                      ;
	         directives                   ;
	         children       ;

	constructor({
		__id,
		name,
		props,
		directives,
		children,
	}                                   ) {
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



;

;

;



;




;




export function createContext                        (name         )


  {
	const context = new LuxContext   (name);
	return {
		"use":   lux => context.peek(lux.__id),
		"layer": ({ value }, lux) => {
			const loadedContext = context.load(value);
			return $($context(loadedContext), lux.directives, lux.children);
		},
	};
}


class LuxContext                         {
	#name          ;
	#values                                = new WeakMap();

	constructor(name                  ) {
		this.#name = name ?? "(anonymous)";
	}


	#getStack(id        )               {
		return this.#values.getOrInsertComputed(id, List.empty);
	}


	#setStack(id        , stack              )       {
		this.#values.set(id, stack);
	}


	load(value   )                            {
		const that = this;
		return new class                                      {
			push(id        )       {
				that.#setStack(id, List.cons(value, that.#getStack(id)));
			}

			pop(id        )       {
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


	peek(id        )             {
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



;





async function picoparse(input        )                       {
	// this function is async despite never awaiting because it ‘absorbs’
	// errors thrown by parseXml into failed promises.
	// ifwhen we have our own picoparser it won't look as weird
	return parseXml(input, { "ignoreUndefinedEntities": true });
}


function convertToLux({
	components,
	input,
	nodes,
}



 )                           {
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
}


 )                           {
	const document = await picoparse(input);
	const nodes    = await convertToLux({
		"components": components,
		"input":      input,
		"nodes":      document.children,
	});
	return nodes;
}


export function picoparserFrom(
	components                              ,
)                                              {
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



;

;
;

;















































;

;

const AtText    = { "at": "text" }                         ;
const AtStart   = { "at": "start" }                        ;
const AtEnd     = { "at": "end" }                          ;
const AtRawHtml = { "at": "html" }                         ;
const AtDoctype = { "at": "doctype" }                      ;
const AtComment = { "at": "comment" }                      ;

const BeforeFragment = {
	"at":   "fragment",
	"when": "before",
}                      ;

const AmidstFragment = {
	"at":   "fragment",
	"when": "amidst",
}                      ;

const AfterFragment = {
	"at":   "fragment",
	"when": "after",
}                      ;

const BeforeContext = {
	"at":   "context",
	"when": "before",
}                      ;

const AmidstContext = {
	"at":   "context",
	"when": "amidst",
}                      ;

const AfterContext = {
	"at":   "context",
	"when": "after",
}                      ;

const BeforeAtomic = {
	"at":   "atomic",
	"when": "before",
}                      ;

const AmidstAtomic = {
	"at":   "atomic",
	"when": "amidst",
}                      ;

const AfterAtomic = {
	"at":   "atomic",
	"when": "after",
}                      ;

const BeforeVirtual = {
	"at":   "virtual",
	"when": "before",
}                      ;

const AfterVirtual = {
	"at":   "virtual",
	"when": "after",
}                      ;


export          class LuxTraverser    {
	         #id                = Symbol();
	#parentList                 = List.empty();
	state          ;

	constructor(initialState   ) {
		this.state = initialState;
	}


	          get currentNode()                               {
		return this.#parentList[0];
	}


	          get parentChain()                 {
		return LuxTraverser.#cachedFlatten(this.#parentList);
	}


	#setParentChainToPush(node                  )       {
		if (getTag(node) !== "") {
			this.#parentList = List.cons(node, this.#parentList);
		}
	}


	#setParentChainToPop(node                  )       {
		if (getTag(node) !== "") {
			const [parentListHead, parentListTail] = this.#parentList;
			if (parentListHead !== node || parentListTail == null) {
				panic(LuxParadox.asymmetricParentChain());
			} else {
				this.#parentList = parentListTail;
			}
		}
	}


	#doContextPush(node                             )       {
		node.inner.context.push(this.#id);
	}


	#doContextPop(node                             )       {
		node.inner.context.pop(this.#id);
	}


	async #asyncDoRunCallback(
		frame                           ,
	)                {
		// this.run(frame) updates the internal state.
		// to signal an error during traversal, .run() can either throw
		// or return a failed promise.
		await this.run(frame);
	}


	async #asyncDoRunCallbackOnChildren(frame


  )                {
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


	async #asyncDoText(text                          )                {
		await this.#asyncDoRunCallback({ ...AtText, "it": String(text) });
	}


	async #asyncDoRawHtml(it                          )                {
		await this.#asyncDoRunCallback({ ...AtRawHtml, it });
	}


	async #asyncDoDoctype(it                             )                {
		await this.#asyncDoRunCallback({ ...AtDoctype, it });
	}


	async #asyncDoComment(it                             )                {
		await this.#asyncDoRunCallback({ ...AtComment, it });
	}


	async #asyncDoFragment(it                              )                {
		await this.#asyncDoRunCallback({ ...BeforeFragment, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstFragment, it });
		await this.#asyncDoRunCallback({ ...AfterFragment, it });
	}


	async #asyncDoContext(it                             )                {
		this.#doContextPush(it);
		await this.#asyncDoRunCallback({ ...BeforeContext, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstContext, it });
		await this.#asyncDoRunCallback({ ...AfterContext, it });
		this.#doContextPop(it);
	}


	async #asyncDoAtomic(it                            )                {
		this.#setParentChainToPush(it);
		await this.#asyncDoRunCallback({ ...BeforeAtomic, it });
		await this.#asyncDoRunCallbackOnChildren({ ...AmidstAtomic, it });
		await this.#asyncDoRunCallback({ ...AfterAtomic, it });
		this.#setParentChainToPop(it);
	}


	async #asyncDoVirtual(it                             )                {
		this.#setParentChainToPush(it);
		await this.#asyncDoRunCallback({ ...BeforeVirtual, it });
		await this.#asyncDoNode(await run(this.#id, it));
		await this.#asyncDoRunCallback({ ...AfterVirtual, it });
		this.#setParentChainToPop(it);
	}


	async #asyncDoNode(it               )                {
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


	async traverse(children                         )                {
		await this.#asyncDoRunCallback(AtStart);
		for (const node of await childrenToAwaitedArray(children)) {
			await this.#asyncDoNode(node);
		}
		await this.#asyncDoRunCallback(AtEnd);
		if (this.#parentList.length !== 0) {
			panic(LuxParadox.asymmetricParentChain());
		}
	}


	;


	static          #cachedFlatten

                     = cached(List.toArray);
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
]         ;

const TrailingSlashModes = [
	"compact",
	"comfortable",
	"spacious",
]         ;



















const DefaultSettings                       = {
	additionalEscapes:     {},
	allCapsDoctype:        true,
	documentType:          "html",
	finalNewline:          true,
	htmlVoidTrailingSlash: true,
	indentationString:     "\t",
	indentHtmlTag:         true,
	newlineString:         "\n",
	trailingSlash:         "comfortable",
	xmlEmptyElementsVoid:  true,
}         ;


function validateCharacterReference(pair         )          {
	if (!Array.isArray(pair)) {
		return false;
	} else {
		const [escapand, escape]            = pair;
		if (typeof escapand !== "string" || typeof escape !== "string") {
			return false;
		} else {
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


class LuxSettings                                 {
	         additionalEscapes                    ;
	         allCapsDoctype                ;
	         documentType                          ;
	         finalNewline                  ;
	         htmlVoidTrailingSlash         ;
	         indentationString            ;
	         indentHtmlTag                 ;
	         newlineString                ;
	         trailingSlash                              ;
	         xmlEmptyElementsVoid          ;

	constructor(settings                                            ) {
		const that = LuxSettings.init(settings);
		this.additionalEscapes     = that.additionalEscapes;
		this.allCapsDoctype        = that.allCapsDoctype;
		this.documentType          = that.documentType;
		this.finalNewline          = that.finalNewline;
		this.htmlVoidTrailingSlash = that.htmlVoidTrailingSlash;
		this.indentationString     = that.indentationString;
		this.indentHtmlTag         = that.indentHtmlTag;
		this.newlineString         = that.newlineString;
		this.trailingSlash         = that.trailingSlash;
		this.xmlEmptyElementsVoid  = that.xmlEmptyElementsVoid;
	}


	static schema                   = (
		Schema.shape({
			allCapsDoctype:        Schema.boolean,
			documentType:          Schema.oneOf(DocumentTypes),
			finalNewline:          Schema.boolean,
			htmlVoidTrailingSlash: Schema.boolean,
			indentationString:     Schema.match(/^[ \t]*$/),
			indentHtmlTag:         Schema.boolean,
			newlineString:         Schema.match(/^[\r\n]*$/),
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
		}                                                   )
	);


	static init(
		settings                                           ,
	)                       {
		return (
			settings == null ?
			DefaultSettings :
			Record.deepMerge(settings, DefaultSettings)
		);
	}


	static validate(
		settings                      ,
	)                {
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



;







;





;








;




;
;

const WhenToIndentChildren = {
	"block":       true,
	"inline":      false,
	"inlineBlock": true,
	"fragment":    false,
	"stacked":     false,
}                                                       ;

const WhenToNewlineAroundChildren = {
	"block":       true,
	"inline":      false,
	"inlineBlock": true,
	"fragment":    false,
	"stacked":     true,
}                                                       ;

const WhenToNewlineBetweenChildren = {
	"block":       true,
	"inline":      false,
	"inlineBlock": false,
	"fragment":    true,
	"stacked":     true,
}                                                       ;

const DefaultMetadata = {
	"attributes": "compact",
	"left":       false,
	"right":      false,
	"newline":    false,
	"void":       false,
}                                                   ;

const AlwaysEscapeInProps = {
	'"': "&quot;",
}                                  ;

const AlwaysEscapeInText = {
	"<": "&lt;",
}                                  ;


function checkPropName({
	name,
	tag,
}


 )                  {
	return (
		Html.isValidAttributeName(name) ?
		Ok(name) :
		Fail(LuxError.malformedPropName({ "name": name, "tag": tag }))
	);
}


function getPropType({
	name,
	tag,
	value,
}



 )                            {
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


function escapeHtml(
	string              ,
	replacements                        ,
)         {
	return Text.replaceBy(Html.escapeLooseAmpersands(string), replacements);
}


function indentationStringAtDepth({
	indentation,
	settings,
}


 )         {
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
}




 )                  {
	const left = await checkPropName({ "name": name, "tag": tag });
	const right = escapeHtml(value, escapes ?? AlwaysEscapeInProps);
	return `${left}="${right}"`;
}


async function drawProp({
	escapes,
	name,
	tag,
	value,
}




 )                           {
	if (name === $children) {
		return undefined;
	} else {
		const prop = await getPropType({
			"name":  name,
			"tag":   tag,
			"value": value,
		});
		return (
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


function sortProps(props       )                      {
	const propsList                      = Object.entries(props);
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


async function drawProps({
	tag,
	props,
	escapes,
}



 )                             {
	if (props == null) {
		return undefined;
	} else {
		const drawnProps = await Promise.all(
			sortProps(props)
			.map                   (([key, value]) => (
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
}


 )                  {
	const zoDoctype = (
		settings.allCapsDoctype ?
		"DOCTYPE" :
		"doctype"
	);
	const theDoctype = (doctype ?? "html").trim();
	const doctypeIsBad = theDoctype.toLowerCase() !== "html";
	return (
		doctypeIsBad ?
		Fail(LuxError.invalidDoctype({
			"doctype": theDoctype,
		})) :
		Ok(`<!${zoDoctype} ${theDoctype}>`)
	);
}


function drawCommentStart()         {
	return "<!--";
}


function drawCommentEnd()         {
	return "-->";
}


function isInvalidComment(content        )          {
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
}




 )                  {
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
}



 )         {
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
}






 )         {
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
}






 )                  {
	if (!Html.isValidTagName(tag)) {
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


function drawStartingTagSafe({ tag }                   )         {
	return drawStartingTagWithoutProps({
		"tag":           tag,
		"isVoid":        false,
		"trailingSlash": "comfortable",
	});
}


function drawEndingTag({ tag }                   )                  {
	return (
		!Html.isValidTagName(tag) ?
		Fail(LuxError.invalidTagName({ "tag": tag })) :
		Ok(drawEndingTagSafe({ tag }))
	);
}


function drawEndingTagSafe({ tag }                   )         {
	return `</${tag}>`;
}


function drawNodeShallowly(node                  )         {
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


function drawChildShallowly(child               )         {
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


function drawChildrenShallowly(children                 )         {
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
}




 )                               {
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
		documentType === "html" ?
		tag in Html.voidElements :
		(
			settings.xmlEmptyElementsVoid &&
			(children?.every(childIsEmpty) ?? true)
		)
	);
	const defaultMetadata = {
		...DefaultMetadata,
		"layout": defaultLayout,
		"void":   defaultIsVoid,
	}         ;
	return resolveDirectives({
		"directives":  directives,
		"props":       props,
		"metadata":    defaultMetadata,
		"parentChain": parentChain,
		"tag":         tag,
	});
}


export async function render(
	children                                     ,
	settings                                ,
)                  {
	const awaitedChildren = await children;
	if (typeof awaitedChildren === "function") {
		return Fail(LuxError.renderGotFunction({
			"fn":   awaitedChildren,
			"name": awaitedChildren.name,
		}));
	} else {
		const renderer = new LuxRenderer(settings);
		await renderer.traverse(awaitedChildren);
		return renderer.state;
	}
}


export async function renderSite(
	pages                           ,
	settings                                            ,
)                                       {
	return Object.fromEntries        (
		await Promise.all(
			Object.entries                             (pages)
			.map                                    (
				async ([fileName, page]) => {
					const document     = $(page, null);
					const renderedPage = await render(document, settings);
					return [fileName, renderedPage]         ;
				},
			),
		),
	);
}


export async function runSite(
	pages                          ,
	settings                                           ,
	callback                                                              ,
)                {
	const cookedSite = await renderSite(pages, settings);
	await Promise.all(
		Object.entries        (cookedSite)
		.map(([name, contents]) => callback(name, contents)),
	);
}


class LuxRenderer extends LuxTraverser         {
	         #escapeInProps                    ;
	         #escapeInText                     ;
	         #settings                      ;
	         #settingsWereEmpty         ;
	#documentType                               ;
	#indentation                        = 0;

	constructor(settings                                            ) {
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


	         #resolve

                                   = cached(node => {
		return resolveNode({
			"node":         node,
			"documentType": this.#documentType,
			"parentChain":  this.parentChain,
			"settings":     this.#settings,
		});
	});


	#setIndentationToHigher()       {
		this.#indentation++;
	}


	#setIndentationToLower()       {
		if (this.#indentation <= 0) {
			panic(LuxParadox.asymmetricIndentation());
		} else {
			this.#indentation--;
		}
	}


	#setStateToWriteNewline()       {
		this.state = this.state.trimEnd() + indentationStringAtDepth({
			"indentation": this.#indentation,
			"settings":    this.#settings,
		});
	}


	#setStateToWriteSpace()       {
		this.state += " ";
	}


	#setStateToWriteRawText(text                          )       {
		this.state += String(text);
	}


	#setStateToWriteText(text                          )       {
		this.state += escapeHtml(
			String(text),
			this.#escapeInText,
		);
	}


	async #asyncDoAtStart()                {
		if (!this.#settingsWereEmpty) {
			await LuxSettings.validate(this.#settings);
		}
	}


	#doAtEnd()       {
		if (this.#settings.finalNewline) {
			this.#setStateToWriteNewline();
		}
	}


	#doAtText(text                          )       {
		this.#setStateToWriteText(text);
	}


	#doAtRawHtml(it                          )       {
		this.#setStateToWriteRawText(it.inner.content ?? "");
	}


	async #asyncDoAtDoctype(it                             )                {
		this.#setStateToWriteRawText(await drawDoctypeTag({
			"doctype":  it.inner.doctype,
			"settings": this.#settings,
		}));
	}


	async #asyncDoAtComment(it                             )                {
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


	async #asyncDoBeforeLeaf(it                  )                {
		const type          = it.type;
		const tag           = getTag(it);
		const children      = getChildren(it);
		const childrenExist = (
			children != null &&
			!children.every(childIsEmpty)
		);
		const isHtmlVoidButHasChildren = (
			this.#documentType === "html" &&
			tag in Html.voidElements &&
			childrenExist
		);
		if (isHtmlVoidButHasChildren) {
			return Fail(LuxError.childrenInVoid({
				"length":          children.length ?? 0,
				"shallowChildren": drawChildrenShallowly(children),
				"tag":             tag,
				"voidElements":    Object.keys(Html.voidElements).toSorted(),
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


	async #asyncDoAmidstLeaf(it                  )                {
		const { "metadata": { layout } } = await this.#resolve(it);
		if (WhenToNewlineBetweenChildren[layout]) {
			this.#setStateToWriteNewline();
		}
	}


	async #asyncDoAfterLeaf(it                  )                {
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


	         run                       = async ({ at, when, it }) => {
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



;

;





;






function luxErrorOf(message        )

              {
	return function self(details) {
		return new LuxError(self, message, details);
	};
}


function luxParadoxOf(message        )

                {
	return function self(details) {
		return new LuxParadox(self, message, details);
	};
}


class LuxErrorOrParadox extends Error {
	         code                       ;
	         details         ;

	constructor(
		fn                ,
		message         ,
		details          ,
	) {
		const formattedMessage = Display.format(message, details ?? undefined);
		super(formattedMessage);
		const me = this.constructor;
		const entries                      = Object.entries(me);
		const code   = entries.find(([, value]) => value === fn)?.[0];
		this.code    = code;
		this.details = details;
		this.message = formattedMessage;
		this.name    = `${me.name} (${code})`;
	}
}


class LuxError extends LuxErrorOrParadox {
	static childrenInVoid




    = luxErrorOf(
		"children of length {{length}} were found in the void element " +
		"<{{tag}}/>, but it is an HTML void element " +
		"(known HTML void elements: {{voidElements|d}})\n" +
		"the following children would have been rendered:\n" +
		"<>\n" +
		"{{shallowChildren|S}}\n" +
		"</>",
	);


	static classListWrongType



    = luxErrorOf(
		"a 'style:set' directive on element <{{tag}}/> was set to " +
		"something other than undefined, null, a boolean, a string, " +
		"a plain JavaScript object, or an iterable of the above; " +
		"found type: {{type|d}}. the exact value was: {{value|d}}",
	);


	static commentPassedNonStringChildren

    = luxErrorOf(
		"a non-empty, non-string element was found among the children " +
		"of a comment node. comment nodes may only contain strings or " +
		"empty children (undefined, null, booleans) as children.\n" +
		"the following children would have been rendered:\n" +
		"<>\n" +
		"{{shallowChildren|S}}\n" +
		"</>",
	);


	static componentReturnedUndefined



    = luxErrorOf(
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


	static contextNotProvided

    = luxErrorOf(
		"context {{contextName|d}} was accessed in a component that " +
		"wasn't located inside a provider for the context",
	);


	static createElementWrongTypes




    = luxErrorOf(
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


	static functionOutsideVirtualChildren

    = luxErrorOf(
		"{{fn|d}} (a function) was found on the surface level of the " +
		"node tree. functions are only allowed as children of " +
		"custom components that consume them, and may not leak " +
		"to the top level.\n" +
		"source code of the function:\n" +
		"```\n" +
		"{{fn|S}}\n" +
		"```",
	);


	static invalidComment

    = luxErrorOf(
		"found invalid comment contents, containing forbidden substrings " +
		"that look like comment node delimiters: \n" +
		"```\n" +
		"{{contents|S}}\n" +
		"```",
	);


	static invalidDoctype

    = luxErrorOf(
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


	static invalidResolvedName





    = luxErrorOf(
		"invalid ID or class name {{resolvedName|d}} was found " +
		"on element <{{tag}}/> after resolving placeholders " +
		"(original string with placeholders was {{name|d}}; " +
		"list of replacements detected was {{replacements|d}}; " +
		"the parent chain was {{parentNames|d}})",
	);


	static invalidTagName

    = luxErrorOf(
		"an element with an invalid tag name {{tag|d}} was found. " +
		"tag names must be non-empty and may not contain certain " +
		"characters such as `/` or `>`",
	);


	static malformedPropName


    = luxErrorOf(
		"a malformed attribute name {{name|d}} was found on " +
		"element <{{tag}}/>. attribute names must be non-empty and " +
		"may not contain certain characters such as `/`, `=`, or `>`",
	);


	static multipleIds

    = luxErrorOf(
		"an annotation may only have at most 1 ID, but " +
		"multiple IDs were found inside of " +
		"annotation {{annotation|d}}",
	);


	static notEnoughParents





    = luxErrorOf(
		"parent chain too short in the element " +
		"<{{tag}}/> when resolving name {{name|d}}; " +
		"required parent chain length {{requiredLength}}; " +
		"found actual parent chain length {{length}}).\n" +
		"the parent chain was {{parentNames|d}}",
	);


	static picoparserDidntFindTag


    = luxErrorOf(
		"Picoparser encountered a tag named {{tag|d}} " +
		"that was not found in the component record.\n" +
		"the set of components was {{componentSet|d}}",
	);


	static picoparserEncounteredWrongNode


    = luxErrorOf(
		"Picoparser encountered an invalid type of XML node " +
		"({{nodeType|d}}). Picoparser snippets only support " +
		"XML elements (like `<div>...</div>`) and plain text.\n" +
		"the following snippet was passed:\n" +
		"```\n" +
		"{{snippet|S}}\n" +
		"```",
	);


	static primitivePropWrongType




    = luxErrorOf(
		"attempt to print a primitive attribute of type {{type|d}} " +
		"when rendering element <{{tag}}/> " +
		"(prop name was {{name|d}}, value was {{value|d}}). " +
		"primitive attributes may only be undefined, null, " +
		"booleans, strings, numbers, or bigints",
	);


	static renderGotFunction


    = luxErrorOf(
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


	static settingsWrongType





    = luxErrorOf(
		"the setting '{{path}}' was found to have the wrong type " +
		"(expected type: {{expectedType|d}}; actual value: {{value|d}}; " +
		"actual type: {{type|d}}). " +
		"the full settings object was {{settings|d}}",
	);


	static styleSetHasNonPrimitive




    = luxErrorOf(
		"a 'style:set' directive on element <{{tag}}/> was set to an " +
		"object with a key {{key|d}} mapped to a non-primitive value; " +
		"found type {{type|d}}. properties in a 'style:set' object " +
		"may only be undefined, null, booleans, strings, numbers, " +
		"or bigints. the exact value found was: {{value|d}}",
	);


	static styleSetWrongType



    = luxErrorOf(
		"a 'style:set' directive on element <{{tag}}/> was set to " +
		"something other than undefined, null, a boolean, a string, " +
		"or a plain JavaScript object; found type: {{type|d}}. " +
		"the exact value was: {{value|d}}",
	);


	static traversedChildWrongType


    = luxErrorOf(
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


class LuxParadox extends LuxErrorOrParadox {
	static asymmetricContexts                     = luxParadoxOf(
		"something is wrong with contexts internally! " +
		"a context was popped more often than it was pushed.",
	);


	static asymmetricIndentation                     = luxParadoxOf(
		"something is wrong with the Renderer class internally! " +
		"the indentation level went down more often than it went up.",
	);


	static asymmetricParentChain                     = luxParadoxOf(
		"something is wrong with the Traverser class internally! " +
		"a parent chain was popped more often than it was pushed.",
	);


	static createElementNullProps                     = luxParadoxOf(
		"something is wrong with the element factory internally! " +
		"one of two equal copies of the second argument is apparently " +
		"nullish, while the other isn't.",
	);


	static impossibleResolvandName                     = luxParadoxOf(
		"something is wrong with directives name resolution internally! " +
		"a placeholder slot was found in the second traversal through a " +
		"resolvand name, but not in the first traversal.",
	);
}
