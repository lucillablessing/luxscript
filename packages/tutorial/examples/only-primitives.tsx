import Lux, { Children } from "@lux/luxscript";

export const OnlyPrimitives: Lux.Component = (_, lux) => {
	const children = lux.children;
	const filteredChildren = children.filter(Children.isPrimitive);
	return <>{filteredChildren}</>;
};

const Example: Lux.Component = () => {
	return (
		<OnlyPrimitives>
			I will be included
			<div>I'm in a node, so I won't</div>
			{0xC0FFEE}
		</OnlyPrimitives>
	);
};

export default Example;
