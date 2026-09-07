import Lux, { Comment } from "luxscript";

const items = [
	<li>nought</li>,
	<li>one</li>,
	<li>two</li>,
];

const UnderscoreLayouts: Lux.Component = () => {
	return (
		<>
			my default layout:
			<ol>{items}</ol>
			“inline” layout:
			<ol _="~">{items}</ol>
			“inline-block” layout:
			<ol _="=">{items}</ol>
			“block” layout (my default):
			<ol _="|">{items}</ol>
			attributes are all on one line by default,
			but ^ toggles that:
			<ol type="a" start={3} reversed>{items}</ol>
			<ol type="a" start={3} reversed _="^">{items}</ol>
			&lt; and &gt; are for dealing with JSX's whitespace collapse
			and reducing the need for manual " " nodes:
			<p _="=">
				<b>no space</b>
				between these two
			</p>
			<p _="=">
				<b _=">">order has</b>
				been restored!
			</p>
			&lbrace; and &rbrace; are like &lt; and &gt;
			but adding spaces inside an element instead:
			<Comment>
				no spaces here
			</Comment>
			<Comment _="{}">
				but this is spaced properly!
			</Comment>
			$ forces a newline after an element:
			<p _="=">
				there's no newline here,<br/>
				but here<br _="$" />
				there is!
			</p>
		</>
	);
};

export default UnderscoreLayouts;
export { UnderscoreLayouts as Example };
