import { createContext } from "luxscript";



export type FakeL10nContextPayload = {
	"l10n": (key: string) => Promise<string>;
};

export type FakeStylesContextPayload = {
	"style": Record<string, string>;
};

export const {
	"layer": AnotherContextLayer,
	"use":   useAnotherContext,
} = createContext<string>("AnotherContext");

export const {
	"layer": FakeL10nContextLayer,
	"use":   useFakeL10nContext,
} = createContext<FakeL10nContextPayload>("FakeL10nContext");

export const {
	"layer": FakeStylesContextLayer,
	"use":   useFakeStylesContext,
} = createContext<FakeStylesContextPayload>("FakeStylesContext");

export const {
	"layer": TestContextLayer,
	"use":   useTextContext,
} = createContext<number>("TestContext");
