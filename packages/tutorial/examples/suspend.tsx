import Lux from "@lux/luxscript";

export const Suspend: Lux.Component<{}, () => Lux.ComponentOut> = (_, lux) => {
	const children = lux.children;
	return (
		<>
			{children.map(template => template())}
		</>
	);
};

const Example: Lux.Component = () => {
	let i = 0;
	return (
		<ol>
			<li>One is {++i}</li>
			<Suspend>
				{() => <li>Three is {++i}</li>}
			</Suspend>
			<li>Two is {++i}</li>
		</ol>
	);
};

export default Example;
