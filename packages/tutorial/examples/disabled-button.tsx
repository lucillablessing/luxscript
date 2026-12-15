import Lux from "@lux/luxscript";

const DisabledButton: Lux.Component = () => {
	return (
		<button
			type="button"
			id="#beautiful-button"
			disabled
		>
			Can't click this
		</button>
	);
};

export default DisabledButton;
