import Lux, { $ } from "../exports.ts";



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
	}) => Lux.ComponentOut;
}

/**
 * Renders each element from an iterable via a template function.
 *
 * The `<Each/>` component is the luxscript equivalent of a for loop. It takes
 * one required prop `in`, containing the iterable to draw items from, and a
 * *function* as a child, through which every item of the iterable is
 * processed. It returns a fragment containing the result of rendering each
 * item in sequence through the provided function.
 * ```tsx
 * <ul>
 *   <Each in={[2, 3, 5]}>{({ it }) => (
 *     <li>{it}</li>
 *   )}</Each>
 * </ul>
 * // renders:
 * // <ul>
 * //   <li>2</li>
 * //   <li>3</li>
 * //   <li>5</li>
 * // </ul>
 * ```
 * The function passed to `<Each/>` takes a single argument: a plain object
 * that exposes the currently visited item under `it`, the current index under
 * `index`, and some additional helper properties:
 * * `count`: the total number of items in the iterator,
 * * `first`: `true` if this is the first item,
 * * `last`: `true` if this is the last item,
 * * `even`: `true` if this item is at an even index (0 is even),
 * * `odd`: `true` if this item is at an odd index.
 *
 * @param in The iterable to iterate through.
 * @param ...children Functions to map each item of the iterable through.
 * They provide the item under the key `it` of their only argument.
 * @see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/14-builtin-components.md|tutorial: built-in components}
 */
const Each: <T>(
	...inputs: Lux.ComponentIn<Each.Props<T>, Each.Children<T>>
) => Lux.ComponentOut = ({
	"in": them,
}, lux) => {
	const children       = lux.children;
	const mappedChildren = children.map(template => {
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
	return $("", lux.directives, mappedChildren);
};

export default Each;
