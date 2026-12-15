import Lux from "@lux/luxscript";

const Path: Lux.Component = () => {
	return (
		<svg
			_="^"
			xmlns="http://www.w3.org/2000/svg"
			width={1}
			height={1}
			viewBox="-0.5 -0.5 2 2"
		>
			<path
				_="^"
				fill="transparent"
				stroke="black"
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="0.125"
				d="
					M 0    0.5
					L 0.5  0
					L 1    0.5
					L 0.5  1
					L 0.25 0.75
					L 0.5  0.5
				"
			/>
		</svg>
	);
};

export default Path;
