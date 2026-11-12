import Lux, { $, Directives } from "luxscript";
import { AnotherContextLayer,
         TestContextLayer,
         useAnotherContext,
         useTextContext }     from "./contexts.ts";



export const AnotherComponent: Lux.Component<{
	"prop"?: string;
}> = ({ prop }, lux) => {
	return $("p", lux.directives,
		$("kbd", null, prop),
		$("samp", null, lux.children),
	);
};


export const AnotherContextConsumer: Lux.Component = async (_, lux) => {
	const string = await useAnotherContext(lux);
	return $("samp", null, string);
};


export const AnotherContextPropagator: Lux.Component = async (_, lux) => {
	const string = await useAnotherContext(lux);
	return $(AnotherContextLayer, { "value": string + "!" }, lux.children);
};


export const AnotherTextComponent: Lux.Component = (_, lux) => {
	return $("", { "_": "~" },
		"hello from AnotherTextComponent and ",
		lux.children,
		" and also ",
		$(TextComponent, null, "nothing!"),
	);
};


export const NestedComponent: Lux.Component<{
	"prop"?:       number;
	"secretProp"?: string;
}> = ({ prop, secretProp }, lux) => {
	return $("section", lux.directives,
		$(TestComponent, null, prop),
		$(TestComponent, null, secretProp),
		lux.children,
	);
};


export const TestBlockComponent: Lux.Component<{
	"prop"?: string;
}> = (_, lux) => {
	const newDirectives = Directives.withAnnotationPlus(lux.directives, "|");
	return $(TestComponent, { ...lux.props, ...newDirectives },
		lux.children,
	);
}


export const TestComponent: Lux.Component<{
	"prop"?: string;
}> = ({ prop }, lux) => {
	return $("div", { "data-prop": prop, ...lux.directives },
		lux.children,
	);
};


export const TestContextConsumer: Lux.Component = async (_, lux) => {
	const number = await useTextContext(lux);
	return $("samp", null, number);
};


export const TestContextPropagator: Lux.Component = async (_, lux) => {
	const number = await useTextContext(lux);
	return $(TestContextLayer, { "value": number + 1 }, lux.children);
};


export const TestErrorComponent: Lux.Component = () => {
	return Promise.reject("error");
};


export const TestForm: Lux.Component<{
	"annotation": Lux.AnnotationType,
}> = ({ annotation }) => {
	return $("form", { "_": annotation },
		$("input", null),
		$("input", null),
	);
};


export const TestPeekComponent: Lux.Component<{
	"peeker": (lux: Lux.Kernel) => unknown,
}> = ({ peeker }, lux) => {
	return $(TestComponent, null, String(peeker(lux)));
};


export const TestThrowingComponent: Lux.Component = () => {
	throw "error";
};


export const TextComponent: Lux.Component = (_, lux) => {
	return $("", { "_": "~" },
		"hello from TextComponent and ",
		lux.children,
	);
}
