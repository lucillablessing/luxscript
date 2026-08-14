import Lux   from "luxscript";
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
export { ThreeHellos as Example };
