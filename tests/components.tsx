import Lux,
       { Directives,
         Fragment,
         Picoparser }            from "luxscript";
import { AnotherContextLayer,
         FakeStylesContextLayer,
         TestContextLayer,
         useAnotherContext,
         useFakeL10nContext,
         useFakeStylesContext,
         useTextContext }        from "./contexts.ts";



export const AnotherComponent: Lux.Component<{
	"prop"?: string;
}> = ({ prop }, lux) => {
	return (
		<p {...lux.directives}>
			<kbd>{prop}</kbd>
			<samp>{lux.children}</samp>
		</p>
	);
};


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


export const AnotherTextComponent: Lux.Component = (_, lux) => {
	return (
		<Fragment _="~">
			<Fragment _=">">
				hello from AnotherTextComponent and
			</Fragment>
			{lux.children}
			<Fragment _="<>">and also</Fragment>
			<TextComponent>nothing!</TextComponent>
		</Fragment>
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


export const NestedComponent: Lux.Component<{
	"prop"?:       number;
	"secretProp"?: string;
}> = ({ prop, secretProp }, lux) => {
	return (
		<section {...lux.directives}>
			<TestComponent>{prop}</TestComponent>
			<TestComponent>{secretProp}</TestComponent>
			{lux.children}
		</section>
	);
};


export const Picoparsed: Lux.Component<{
	"from"?: Parameters<typeof Picoparser.from>[0];
}, string> = ({ from }, lux) => {
	const children = lux.children;
	const parsed   = children.map(Picoparser.from(from ?? {}));
	return (
		<Fragment {...Directives.withAnnotationPlus(lux.directives, "~")}>
			{parsed}
		</Fragment>
	);
};


export const TestBlockComponent: Lux.Component<{
	"prop"?: string;
}> = (_, lux) => {
	return (
		<TestComponent
			{...lux.props}
			{...Directives.withAnnotationPlus(lux.directives, "|")}
		>
			{lux.children}
		</TestComponent>
	);
};


export const TestComponent: Lux.Component<{
	"prop"?: string;
}> = ({ prop }, lux) => {
	return (
		<div data-prop={prop} {...lux.directives}>
			{lux.children}
		</div>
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


export const TestErrorComponent: Lux.Component = () => {
	return Promise.reject("error");
};


export const TestForm: Lux.Component<{
	"annotation": Lux.AnnotationType,
}> = ({ annotation }) => {
	return (
		<form _={annotation}>
			<input/>
			<input/>
		</form>
	);
};


export const TestPeekComponent: Lux.Component<{
	"peeker": (lux: Lux.Kernel) => unknown,
}> = ({ peeker }, lux) => {
	return (
		<TestComponent>{String(peeker(lux))}</TestComponent>
	);
};


export const TestThrowingComponent: Lux.Component = () => {
	throw "error";
};


export const TextComponent: Lux.Component = (_, lux) => {
	return (
		<Fragment _="~">
			<Fragment _=">">
				hello from TextComponent and
			</Fragment>
			{lux.children}
		</Fragment>
	);
};
