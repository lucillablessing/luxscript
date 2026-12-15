import { createContext } from "@lux/luxscript";

type FormIdContext = {
	"id": string;
};

export const {
	use:   useFormIdContext,
	layer: FormIdContextLayer,
} = createContext<FormIdContext>("formId");

export default FormIdContextLayer;
