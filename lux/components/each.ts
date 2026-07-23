import * as Lux        from "../exports.ts";
import { $, Children } from "../exports.ts";



namespace Each {
	export type Props<T> = {
		"in": Iterable<T>;
	};

	export type Children<T> = (iteratee: {
		"it":    T;
		"index": number;
		"count": number;
		"first": boolean;
		"last":  boolean;
		"even":  boolean;
		"odd":   boolean;
	}) => Lux.NodeType;
}

const Each: <T>(
	...inputs: Lux.ComponentIn<Each.Props<T>, Each.Children<T>>
) => Lux.ComponentOut = async ({
	"in": them,
}, lux) => {
	const mappedChildren = Children.toArray(lux.children).map(template => {
		const items         = [...them];
		const count         = items.length;
		const countMinusOne = count - 1;
		return items.map((it, index) => template({
			"it":    it,
			"index": index,
			"count": count,
			"first": index === 0,
			"last":  index === countMinusOne,
			"even":  index % 2 === 0,
			"odd":   index % 2 !== 0,
		}));
	});
	return $("", lux.directives, ...mappedChildren);
};

export default Each;
