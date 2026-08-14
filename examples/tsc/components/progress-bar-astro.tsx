import Lux from "luxscript";

namespace ProgressBarAstro {
	export type Props = {
		"progress": "none" | "half" | "done";
	};
}

const ProgressBarAstro: Lux.Component<ProgressBarAstro.Props> = (_, lux) => {
	const { progress } = lux.props;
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

export default ProgressBarAstro;
