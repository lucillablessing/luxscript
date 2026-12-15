import Lux from "@lux/luxscript";

export const ProgressBarReact: Lux.Component<{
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

namespace ProgressBarAstro {
	export type Props = {
		"progress": "none" | "half" | "done";
	};
}

export const ProgressBarAstro: Lux.Component<ProgressBarAstro.Props> = (_, lux) => {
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

const Example: Lux.Component = () => {
	return (
		<>
			<ProgressBarReact progress="none" />
			<ProgressBarAstro progress="half" />
			<ProgressBarReact progress="done" />
		</>
	);
};

export default Example;
