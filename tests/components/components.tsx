import Lux, { Directives, Fragment } from "@lux/luxscript";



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
