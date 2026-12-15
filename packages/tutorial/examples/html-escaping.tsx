import Lux from "@lux/luxscript";

const HtmlEscaping: Lux.Component = () => {
	return (
		<>
			<p>{"π < τ & 0 < 1"}</p>
			<button
				data-script={"on click put \"hello & howdy!\" into me"}
			></button>
		</>
	);
};

export default HtmlEscaping;
