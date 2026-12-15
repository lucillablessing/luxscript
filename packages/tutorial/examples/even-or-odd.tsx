import Lux, { If, Else } from "@lux/luxscript";

export const EvenOrOdd: Lux.Component<{ "it": number }> = ({ it }) => {
	return (
		<If true={it % 2 === 0} _="~">
			{it} is even
			<Else _="~">
				{it} is odd
			</Else>
		</If>
	);
};

const Example: Lux.Component = () => {
	return (
		<>
			<EvenOrOdd it={4} />
			<EvenOrOdd it={5} />
		</>
	);
};

export default Example;
