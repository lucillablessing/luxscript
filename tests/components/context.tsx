import Lux, { Directives }       from "@lux/luxscript";
import { AnotherContextLayer,
         FakeStylesContextLayer,
         TestContextLayer,
         useAnotherContext,
         useFakeL10nContext,
         useFakeStylesContext,
         useTextContext }        from "../helpers/contexts.ts";



export const AnotherContextConsumer: Lux.Component = async (_, lux) => {
	const string = await useAnotherContext(lux);
	return (
		<samp>{string}</samp>
	);
};


export const AnotherContextPropagator: Lux.Component = async (_, lux) => {
	const string = await useAnotherContext(lux);
	return (
		<AnotherContextLayer value={string + "!"}>
			{lux.children}
		</AnotherContextLayer>
	);
};


export const FakeLocalizedCheckbox: Lux.Component<{
	"checked"?: boolean;
}> = async ({ checked = false }, lux) => {
	const { l10n } = await useFakeL10nContext(lux);
	const key = checked ? "on" : "off";
	return (
		<label _="~">
			<input
				{...Directives.withAnnotationPlus(lux.directives, ">")}
				type="checkbox"
				checked={checked}
			/>
			{l10n(key)}
		</label>
	);
};


export const FakeStyledSpan: Lux.Component = async (_, lux) => {
	const { style } = await useFakeStylesContext(lux);
	return (
		<span {...Directives.withStylesPlus(lux.directives, style)}>
			{lux.children}
		</span>
	);
};


export const FakeStylesContextPropagator: Lux.Component<{
	"style"?: Record<string, string>;
}> = async ({ style }, lux) => {
	const { "style": previousStyle } = await useFakeStylesContext(lux);
	return (
		<FakeStylesContextLayer
			value={{ "style": { ...previousStyle, ...style } }}
		>
			{lux.children}
		</FakeStylesContextLayer>
	);
};


export const TestContextConsumer: Lux.Component = async (_, lux) => {
	const number = await useTextContext(lux);
	return (
		<samp>{number}</samp>
	);
};


export const TestContextPropagator: Lux.Component = async (_, lux) => {
	const number = await useTextContext(lux);
	return (
		<TestContextLayer value={number + 1}>
			{lux.children}
		</TestContextLayer>
	);
};
