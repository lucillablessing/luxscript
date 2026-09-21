import Lux, { $ }                  from "luxscript";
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



export const AnotherContextConsumer: Lux.Component = async (_, lux) => {
	const string = await useAnotherContext(lux);
	return $("samp", null, string);
};


export const AnotherContextPropagator: Lux.Component = async (_, lux) => {
	const string = await useAnotherContext(lux);
	return $(AnotherContextLayer, { "value": string + "!" }, lux.children);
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


export const FormWithId: Lux.Component<FormIdContext> = async ({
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


export const Section: Lux.Component = async (_, lux) => {
	try {
		const { level } = await useHeadingLevelContext(lux);
		const nextLevel = next(level);
		return (
			$(HeadingLevelContextLayer, { "value": { "level": nextLevel } },
				$("section", lux.directives, lux.children)
			)
		);
	} catch {
		return (
			$(HeadingLevelContextLayer, { "value": { "level": 2 } },
				$("section", lux.directives, lux.children)
			)
		);
	}
};


export const TestComponent: Lux.Component = (_, lux) => {
	return $("div", null, lux.children);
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


export const TestThrowingComponent: Lux.Component = () => {
	throw "error";
};
