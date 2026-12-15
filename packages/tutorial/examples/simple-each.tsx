import Lux from "@lux/luxscript";

namespace SimpleEach {
	export type Props<T> = {
		"in": T[];
	};
	export type Children<T> = (child: T) => Lux.ComponentOut;
}

export const SimpleEach: <T>(
	...inputs: Lux.ComponentIn<SimpleEach.Props<T>, SimpleEach.Children<T>>
) => Lux.ComponentOut = ({ "in": them }, lux) => {
	const children       = lux.children;
	const mappedChildren = children.map(template => them.map(template));
	return (
		<>{mappedChildren}</>
	);
};

const Example: Lux.Component = () => {
	return (
		<>
			<h2>First five primes</h2>
			<ol>
				<SimpleEach in={[2, 3, 5, 7, 11]}>{it => (
					<li>{it}</li>
				)}</SimpleEach>
			</ol>
		</>
	);
};

export default Example;
