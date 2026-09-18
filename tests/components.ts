import Lux, { $ } from "luxscript";



export const TestComponent: Lux.Component = (_, lux) => {
	return $("div", null, lux.children);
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
