import Lux from "@lux/luxscript";

export const ProgressBarDynamic: Lux.Component<{
	"progress": number;
}> = ({ progress }) => {
	const percentage = 100 * progress;
	return <progress max="100" value={percentage}>{percentage}%</progress>;
};

const Example: Lux.Component = () => {
	return (
		<>
			<ProgressBarDynamic progress={0.25} />
			<ProgressBarDynamic progress={0.50} />
			<ProgressBarDynamic progress={0.75} />
		</>
	);
};

export default Example;
