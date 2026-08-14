import Lux from "luxscript";

const Suspend: Lux.Component<{}, () => Lux.ComponentOut> = (_, lux) => {
	return (
		<>
			{lux.children.map(template => template())}
		</>
	);
};

export const Example: Lux.Component = () => {
	let i = 0;
	return (
		<ul>
			<li>One is {++i}</li>
			<Suspend>
				{() => <li>Three is {++i}</li>}
			</Suspend>
			<li>Two is {++i}</li>
		</ul>
	);
};

export default Suspend;
