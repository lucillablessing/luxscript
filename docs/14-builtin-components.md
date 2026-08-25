# built-in components

luxscript comes with a handful of built-in function components. you've encountered one of them before, `<Doctype/>`, which is actually simply a wrapper around the [special `$doctype(...)` magic key](./12-using-luxscript-without-jsx.md#special-tags). the same goes for `<Comment/>`, which is a wrapper around `$comment`, and `<Fragment/>` (also known as `<_/>`), which is the way to add directives to a JSX fragment.

these exist because TypeScript JSX only allows non-empty lowercase strings and function components, and are very boring. but there also are a few other components that luxscript itself provides that are a little more interesting.


## `<If/>` and `<Else/>`

the idiomatic way to render something conditionally in React JSX is [to write a ternary expression inside curly braces or to use `if` statements](https://react.dev/learn/conditional-rendering). but the latter are full-on statements in JavaScript, not expressions, and the former look ugly a lot of the time. luxscript offers yet another alternative – the `If` component:

```tsx
// tsc/components/even-or-odd.tsx

import Lux, { If, Else } from "luxscript";

const EvenOrOdd: Lux.Component<{ it: number }> = ({ it }) => {
	return (
		<If true={it % 2 === 0} _="~">
			{it} is even
			<Else _="~">
				{it} is odd
			</Else>
		</If>
	);
};

export const Example: Lux.Component = () => {
	return (
		<>
			<EvenOrOdd it={4} />
			<EvenOrOdd it={5} />
		</>
	);
};

export default EvenOrOdd;
```
```html
<!-- generated/even-or-odd.html -->

4 is even
5 is odd
```

`If` takes the optional props `true` and `false` (yes, those are valid prop names in modern JSX!) and checks an “if condition”. for the “if condition” to be satisfied,

* if `true` is supplied, its value must be truthy;
* if `false` is supplied, its value must be falsy.

(the idea is that `<If true={condition} />` looks kinda like `if (true === condition)`.)

if the “if condition” is satisfied, `If` will render all of its children that are not `Else` nodes; otherwise, it will render only the `Else` nodes. in particular, if there are no `Else` nodes, it will render its children if its condition is satisfied and nothing otherwise. (the idiomatic way to write conditional logic with `If` is to have just one `Else` node and to have it as the last child (or no `Else` nodes at all), but you can technically have any number of them and anywhere.)

`If` has one disadvantage over the “normal” ways of writing conditions in JSX (`if` statements or ternaries), namely that TypeScript won't do type narrowing. in a way, this makes sense, since the entire node tree visible in the definition of a component is evaluated at the time that component is being rendered, and it's only the invocation of function components that's delayed, so `If` isn't lazy in the same way that operators like the ternary are. still, sometimes it sucks, and very occasionally there's no easy way around it. in that case, you might need to resort to classic methods of conditional rendering.


## `<Each/>`

similarly to `<If/>`, `<Each/>` exists to make prettier JSX. the idiomatic way to loop through an array of items and render some JSX for each one in React is [to open a curly brace expression and use `Array.prototype.map`](https://react.dev/learn/rendering-lists), which again is quite ugly. (`for`-`of` loops don't even work here as an alternative unless you're willing to `.push` to an array… yuck!)

`<Each/>` uses the render pattern mentioned in the [section on children](./03-passing-children.md): its children are *functions* that will be invoked with a special input generated from each item of the iterable passed into the `in` prop. this input is a plain JavaScript object with the current item itself under `it`, the current index under `index`, and a few extra properties inspired by Angular's [`@for` template block](https://angular.dev/api/core/@for#index-and-other-contextual-variables):

* `count`: the total number of items processed;
* `first`: `true` if this is the first item, `false` otherwise;
* `last`: `true` if this is the last item, `false` otherwise;
* `even`: `true` if this is an item at an even index (0, 2, 4, …), `false` otherwise;
* `odd`: `true` if this is an item at an odd index, `false` otherwise.

```tsx
// tsc/components/fancy-table.tsx

import Lux, { If, Else, Each } from "luxscript";

const FancyTable: Lux.Component<{
	caption: string;
	data:    (string | number)[][];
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

export const Example: Lux.Component = () => {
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

export default FancyTable;
```
```html
<!-- generated/fancy-table.html -->

<table>
	<caption>Some meaningless data</caption>
	<tbody>
		<tr class="gray">
			<th>Meaninglessness</th>
			<td>100</td>
			<td>200</td>
			<td>300</td>
		</tr>
		<tr class="white">
			<th>Randomness</th>
			<td>50</td>
			<td>10</td>
			<td>0</td>
		</tr>
		<tr class="gray">
			<th>Unpredictability</th>
			<td>3</td>
			<td>-4</td>
			<td>25</td>
		</tr>
		<tr class="white">
			<th>Variance</th>
			<td>15</td>
			<td>10</td>
			<td>0.1</td>
		</tr>
	</tbody>
</table>
```
