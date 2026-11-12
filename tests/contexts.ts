import { createContext } from "luxscript";
import type { Level }    from "./misc.ts";



export type FormIdContext = {
	"id": string;
};

export type HeadingLevelContext = {
	"level": Level;
};

export const {
	"layer": AnotherContextLayer,
	"use":   useAnotherContext,
} = createContext<string>("AnotherContext");

export const {
	"layer": TestContextLayer,
	"use":   useTextContext,
} = createContext<number>("TestContext");
