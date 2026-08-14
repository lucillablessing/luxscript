import Lux              from "luxscript";
import ProgressBarAstro from "./progress-bar-astro.tsx";
import ProgressBarReact from "./progress-bar-react.tsx";

const ProgressBars: Lux.Component = () => {
	return (
		<>
			<ProgressBarReact progress="none" />
			<ProgressBarAstro progress="half" />
			<ProgressBarReact progress="done" />
		</>
	);
};

export default ProgressBars;
export { ProgressBars as Example };
