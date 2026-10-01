import Lux, { $, Directives }      from "luxscript";
import { type FormIdContext,
         AnotherContextLayer,
         FormIdContextLayer,
         HeadingLevelContextLayer,
         TestContextLayer,
         useAnotherContext,
         useFormIdContext,
         useHeadingLevelContext,
         useTextContext }          from "./contexts.ts";
import { type Level, next }        from "./misc.ts";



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


export const FormIdFieldset: Lux.Component<Lux.AnyProps> = async (_, lux) => {
	const { id } = await useFormIdContext(lux);
	return $("fieldset", { ...lux.props, "form": id, ...lux.directives },
		lux.children,
	);
}


export const FormIdInput: Lux.Component<Lux.AnyProps> = async (_, lux) => {
	const { id } = await useFormIdContext(lux);
	return $("input", { ...lux.props, "form": id, ...lux.directives });
};


export const FormWithId: Lux.Component<FormIdContext> = ({
	id,
}, lux) => {
	return $(FormIdContextLayer, { "value": { "id": id } },
		$("form", { ...lux.props, "id": id, ...lux.directives },
			lux.children,
		),
	);
};


export const Heading: Lux.Component = async (_, lux) => {
	try {
		const { level } = await useHeadingLevelContext(lux);
		const headingTag: `h${Level}` = `h${level}`;
		return $(headingTag, lux.directives, lux.children);
	} catch {
		return $("h2", lux.directives, lux.children);
	}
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


export const Section: Lux.Component = async (_, lux) => {
	try {
		const { level } = await useHeadingLevelContext(lux);
		const nextLevel = next(level);
		return $(HeadingLevelContextLayer, { "value": { "level": nextLevel } },
			$("section", lux.directives, lux.children),
		);
	} catch {
		return $(HeadingLevelContextLayer, { "value": { "level": 2 } },
			$("section", lux.directives, lux.children),
		);
	}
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
