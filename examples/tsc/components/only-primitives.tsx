import Lux, { Children } from "luxscript";

const OnlyPrimitives: Lux.Component = (_, lux) => {
	const filteredChildren = lux.children.filter(Children.isPrimitive);
	return <>{filteredChildren}</>;
};

export const Example: Lux.Component = () => {
	return (
		<OnlyPrimitives>
			I will be included
			<div>I'm in a node, so I won't</div>
			{0xC0FFEE}
		</OnlyPrimitives>
	);
};

export default OnlyPrimitives;
