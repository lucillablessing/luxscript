import Lux, { If, Else, Each } from "@lux/luxscript";

export const FancyTable: Lux.Component<{
	"caption": string;
	"data":    (string | number)[][];
}> = ({ caption, data }) => {
	return (
		<table>
			<caption>{caption}</caption>
			<tbody>
				<Each in={data}>{({ it: row, even, odd }) => (
					<tr class:list={[even && "gray", odd && "white"]}>
						<Each in={row}>{({ it: cell, first }) => (
							<If true={first}>
								<th>{cell}</th>
								<Else><td>{cell}</td></Else>
							</If>
						)}</Each>
					</tr>
				)}</Each>
			</tbody>
		</table>
	);
};

const Example: Lux.Component = () => {
	const data = [
		["Meaninglessness",  100, 200, 300],
		["Randomness",        50,  10,   0],
		["Unpredictability",   3,  -4,  25],
		["Variance",          15,  10, 0.1],
	];
	return (
		<FancyTable
			caption="Some meaningless data"
			data={data}
		/>
	);
};

export default Example;
