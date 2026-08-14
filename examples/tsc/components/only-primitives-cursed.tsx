import Lux, { Children } from "luxscript";

const OnlyPrimitivesCursed: Lux.Component = async ({ $$ }) => {
	const children = await Children.toAwaitedArray($$);
	const filteredChildren = children.filter(Children.isPrimitive);
	return <>{filteredChildren}</>;
};

export const Example: Lux.Component = () => {
	return (
		<OnlyPrimitivesCursed>
			I will be included
			<div>I'm in a node, so I won't</div>
			{0xC0FFEE}
		</OnlyPrimitivesCursed>
	);
};

export default OnlyPrimitivesCursed;
