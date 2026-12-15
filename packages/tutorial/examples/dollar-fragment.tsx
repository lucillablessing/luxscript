import Lux, { _ } from "@lux/luxscript";

const DollarFragment: Lux.Component = () => {
	return (
		<p _="=">
			here's a manual line break<_ _="$" />
			in my lovely paragraph<_ _="$" />
			<_ _="$" />
			and here's a blank line, which normally can't occur!
		</p>
	);
};

export default DollarFragment;
