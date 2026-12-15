import Lux   from "@lux/luxscript";
import Hello from "./hello.tsx";

const ThreeHellos: Lux.Component = () => {
	return (
		<div>
			<Hello/>
			<Hello/>
			<Hello/>
		</div>
	);
};

export default ThreeHellos;
