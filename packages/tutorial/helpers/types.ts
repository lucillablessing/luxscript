import Lux                from "@lux/luxscript";
import type chapters      from "../data/chapters.json";
import type externalLinks from "../data/external-links.json";
import type pathPatterns  from "../data/path-patterns.json";
import type places        from "./places.ts";



export type Chapters        = typeof chapters;
export type ExternalLinks   = typeof externalLinks;
export type PathPatterns    = typeof pathPatterns;
export type Places          = typeof places;

export type ChapterKey      = keyof Chapters;
export type Chapter         = Lux.Types.Values<Chapters>;
export type ExternalLinkKey = keyof ExternalLinks;
export type PathPatternKey  = keyof PathPatterns;
