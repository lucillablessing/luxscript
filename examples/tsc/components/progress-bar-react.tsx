import Lux from "luxscript";

const ProgressBarReact: Lux.Component<{
	"progress": "none" | "half" | "done";
}> = ({ progress }) => {
	switch (progress) {
		case "none": {
			return <progress max="100" value="0">0%</progress>;
		}
		case "half": {
			return <progress max="100" value="50">50%</progress>;
		}
		case "done": {
			return <progress max="100" value="100">100%</progress>;
		}
	}
};

export default ProgressBarReact;
