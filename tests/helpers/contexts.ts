import { createContext } from "@lux/luxscript";



export type FakeHeadingAlignerContextPayload = {
	"alignments": Map<string, "left" | "right">;
};

export type FakeL10nContextPayload = {
	"l10n": (key: string) => Promise<string>;
};

export type FakeStylesContextPayload = {
	"style": Record<string, string>;
};

export type FakeTocContextPayload = {
	"toc": string[];
};

export const {
	"layer": AnotherContextLayer,
	"use":   useAnotherContext,
} = createContext<string>("AnotherContext");

export const {
	"layer": FakeHeadingAlignerContextLayer,
	"use":   useFakeHeadingAlignerContext,
} = createContext<FakeHeadingAlignerContextPayload>(
	"FakeHeadingAlignerContext",
);

export const {
	"layer": FakeL10nContextLayer,
	"use":   useFakeL10nContext,
} = createContext<FakeL10nContextPayload>(
	"FakeL10nContext",
);

export const {
	"layer": FakeStylesContextLayer,
	"use":   useFakeStylesContext,
} = createContext<FakeStylesContextPayload>(
	"FakeStylesContext",
);

export const {
	"layer": FakeTocContextLayer,
	"use":   useFakeTocContext,
} = createContext<FakeTocContextPayload>(
	"FakeTocContext",
);

export const {
	"layer": TestContextLayer,
	"use":   useTextContext,
} = createContext<number>("TestContext");
