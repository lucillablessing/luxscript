import Lux                  from "luxscript";
import FormIdContextLayer,
       { useFormIdContext } from "./context/form-id-context.ts";

export const FormWithId: Lux.Component<{ "id": string }> = async ({
	id,
}, lux) => {
	return (
		<FormIdContextLayer value={{ id }}>
			<form {...lux.props} {...lux.directives} id={id}>
				{lux.children}
			</form>
		</FormIdContextLayer>
	);
};

export const FormIdFieldset: Lux.Component<Lux.AnyProps> = async (_, lux) => {
	const { id } = await useFormIdContext(lux);
	return (
		<fieldset {...lux.props} {...lux.directives} form={id}>
			{lux.children}
		</fieldset>
	);
};

export const FormIdInput: Lux.Component<Lux.AnyProps> = async (_, lux) => {
	const { id } = await useFormIdContext(lux);
	return <input {...lux.props} {...lux.directives} form={id} />;
};

const Example: Lux.Component = () => {
	return (
		<FormWithId id="my-beautiful-form">
			<FormIdFieldset>
				<FormIdInput type="checkbox" />
				<FormIdInput type="text" />
			</FormIdFieldset>
		</FormWithId>
	);
};

export default Example;
