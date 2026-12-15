import Lux from "@lux/luxscript";

const ElementTypes: Lux.Component = () => {
	return (
		<>
			<p>Note how the script's {"<"} is not escaped, but mine is</p>
			<script>{"alert(1 < 2);"}</script>
			<svg>
				<circle cx="20" cy="20" r="10" />
				<g>
					<circle cx="40" cy="40" r="20" />
				</g>
			</svg>
		</>
	);
};

export default ElementTypes;
