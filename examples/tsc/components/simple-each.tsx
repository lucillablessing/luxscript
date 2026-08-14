import Lux from "luxscript";

namespace SimpleEach {
	export type Props<T> = {
		in: T[];
	};
	export type Children<T> = (child: T) => Lux.ComponentOut;
}

const SimpleEach: <T>(
	...inputs: Lux.ComponentIn<SimpleEach.Props<T>, SimpleEach.Children<T>>
) => Lux.ComponentOut = ({ in: them }, lux) => {
	return (
		<>
			{lux.children.map(template => them.map(template))}
		</>
	);
};

export const Example: Lux.Component = () => {
	return (
		<>
			<h2>First five primes</h2>
			<ul>
				<SimpleEach in={[2, 3, 5, 7, 11]}>{it => (
					<li>{it}</li>
				)}</SimpleEach>
			</ul>
		</>
	);
};

export default SimpleEach;
