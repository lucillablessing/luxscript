import { createContext } from "luxscript";



export type FakeStylesContextPayload = {
	"style": Record<string, string>;
};

export const {
	"layer": AnotherContextLayer,
	"use":   useAnotherContext,
} = createContext<string>("AnotherContext");

export const {
	"layer": FakeStylesContextLayer,
	"use":   useFakeStylesContext,
} = createContext<FakeStylesContextPayload>("FakeStylesContext");

export const {
	"layer": TestContextLayer,
	"use":   useTextContext,
} = createContext<number>("TestContext");
