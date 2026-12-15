import Lux, { _, Each } from "@lux/luxscript";



namespace Blank {
	export type Props = {
		"n"?: number;
	};
}

const Blank: Lux.Component<Blank.Props, undefined> = ({ n = 1 }) => {
	return (
		<>
			<Each in={Array.from({ length: n })}>{() => (
				<_ _="$" />
			)}</Each>
		</>
	);
};

export default Blank;
