import * as Lux            from "../../lux/exports.ts";
import { $, __, Children } from "../../lux/exports.ts";



namespace Each {
	export type Props<T> = {
		in: Iterable<T>;
	};

	export type Children<T> = (iteratee: {
		it:    T;
		index: number;
		count: number;
		first: boolean;
		last:  boolean;
		even:  boolean;
		odd:   boolean;
	}) => Lux.Node;
}

const Each: <T>(
	...inputs: Lux.ComponentIn<Each.Props<T>, Each.Children<T>>
) => Lux.ComponentOut = async ({
	in: them,
}, lux) => (
	$(__, lux.directives, Children.toArray(lux.children).flatMap(template => {
		const items = [...them];
		const count = items.length;
		return items.map((it, index) => template({
			it,
			index,
			count,
			first: index === 0,
			last:  index === count - 1,
			even:  index % 2 === 0,
			odd:   index % 2 !== 0,
		}));
	}))
);

export default Each;
