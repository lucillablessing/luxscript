<h1>built-in components</h1>
<a href="13-using-luxscript-without-typescript.md">❮ previous: using luxscript without TypeScript</a> · <a href="../readme.md">home</a> · <a href="15-the-traverser-class.md">next: the <code>Traverser</code> class ❯</a>
<hr/>
<p>
	luxscript comes with a handful of built-in function components. you've encountered one of them before, <code>&lt;Doctype/&gt;</code>. another interface to special HTML constructs is <code>&lt;Comment/&gt;</code>, allowing you to add HTML comments, and <code>&lt;Fragment/&gt;</code> (aka <code>&lt;_/&gt;</code>), which is the way to add directives to a JSX fragment.
</p>
<p>
	these exist because TypeScript JSX only allows non-empty lowercase strings and function components, and are admittedly very boring. but luxscript also comes with a few other components that are a little more interesting.
</p>
<h2><code>&lt;If/&gt;</code> and <code>&lt;Else/&gt;</code></h2>
<p>
	the idiomatic way to render something conditionally in React JSX is <a href="https://react.dev/learn/conditional-rendering">to write a ternary expression inside curly braces or to use <code>if</code> statements</a>. but the latter are full-on <em>statements</em> in JavaScript, not <em>expressions</em>, and the former look ugly a lot of the time. luxscript offers yet another alternative – the <code>&lt;If/&gt;</code> component:
</p>

```tsx
// ../examples/even-or-odd.tsx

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
```
```html
4 is even
5 is odd
```
<p>
	<code>&lt;If/&gt;</code> takes the optional props <code>true</code> and <code>false</code> (yes, those are valid prop names in modern JSX!) and uses them to check an “if condition”. for the “if condition” to be satisfied,
</p>
<ul>
	<li>if <code>true</code> is supplied, its value must be truthy;</li>
	<li>if <code>false</code>is supplied, its value must be falsy.</li>
</ul>
<p>
	(the idea is that <code>&lt;If true=&lbrace;condition&rbrace; /&gt;</code> looks kinda like <code>if (true === condition)</code>.)
</p>
<p>
	if the “if condition” is satisfied, <code>&lt;If/&gt;</code> will render all of its children that are not <code>&lt;Else/&gt;</code> nodes; otherwise, it will render <em>only</em> the <code>&lt;Else/&gt;</code> nodes. in particular, if there are no <code>&lt;Else/&gt;</code> nodes, it will render its children if its condition is satisfied and nothing otherwise. the idiomatic way to write conditional logic with <code>&lt;If/&gt;</code> is to have just one <code>&lt;Else/&gt;</code> node as the last child, or none at all, but you can technically have any number of them and anywhere.
</p>
<p>
	<code>&lt;If/&gt;</code> has one disadvantage over the “normal” ways of writing conditions in JSX (that is, <code>if</code> statements or ternaries), namely that TypeScript won't do type narrowing. in a way, that makes sense, since the entire node tree visible in the definition of a component is evaluated at the time that component is being rendered, and it's only the <em>invocation</em> of function components that's delayed, so <code>&lt;If/&gt;</code> isn't lazy in the same way that operators like the ternary are. still, sometimes it sucks, and very occasionally there's no way around it. in that case, you might need to resort to classic methods of conditional rendering.
</p>
<p>
	also, keep in mind that <code>&lt;If/&gt;</code> only reacts to <code>&lt;Each/&gt;</code> nodes that are its <em>direct</em> children. any <code>&lt;Each/&gt;</code> node whose direct parent isn't an <code>&lt;If/&gt;</code> node simply behaves like a <code>&lt;Fragment/&gt;</code>.
</p>
<h2><code>&lt;Each/&gt;</code></h2>
<p>
	similarly to <code>&lt;If/&gt;</code>, <code>&lt;Each/&gt;</code> exists to make prettier JSX. the idiomatic way to loop through an array of items and render some JSX for each one in React is <a href="https://react.dev/learn/rendering-lists">to open a curly brace expression and use <code>Array.prototype.map</code></a>, which again is quite ugly. (<code>for</code>-<code>of</code> loops don't even work here as an alternative unless you're willing to <code>.push</code> to an array… yuck!)
</p>
<p>
	<code>&lt;Each/&gt;</code> uses the render pattern mentioned in the <a href="03-passing-children.md">children chapter</a>: its children are <em>functions</em> that will be invoked with a special input generated from each item of the iterable passed into the <code>in</code> prop of <code>&lt;Each/&gt;</code>. this input is a plain JavaScript object with the current item itself under <code>it</code>, the current index under <code>index</code>, and a few extra properties inspired by Angular's <a href="https://angular.dev/api/core/@for#index-and-other-contextual-variables"><code>@for</code> template block</a>:
</p>
<ul>
	<li><code>count</code>: the total number of items processed;</li>
	<li><code>first</code>: <code>true</code> if and only if this is the first item;</li>
	<li><code>last</code>: <code>true</code> if and only if this is the last item;</li>
	<li><code>even</code>: <code>true</code> if and only if this is an item at an even index (0, 2, 4, …);</li>
	<li><code>odd</code>: <code>true</code> if and only if this is an item at an odd index.</li>
</ul>
<p>
	here's an example of a completely overengineered way to render a zebra table. for a real website, just use the CSS <code>:nth-child(even)</code> and <code>:nth-child(odd)</code> selectors.
</p>

```tsx
// ../examples/fancy-table.tsx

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
```
```html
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
<hr/>
<a href="13-using-luxscript-without-typescript.md">❮ previous: using luxscript without TypeScript</a> · <a href="../readme.md">home</a> · <a href="15-the-traverser-class.md">next: the <code>Traverser</code> class ❯</a>
