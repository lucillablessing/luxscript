import Lux from "@lux/luxscript";

export const FancyQuote: Lux.Component<{
	"bold"?:   boolean;
	"italic"?: boolean;
}> = ({ bold, italic }, lux) => {
	return (
		<blockquote class:list={[
			italic && "italic",
			bold   && "bold",
		]}>
			{lux.children}
		</blockquote>
	);
};

export const FancyQuoteWithObject: Lux.Component<{
	"bold"?:   boolean;
	"italic"?: boolean;
}> = ({ bold, italic }, lux) => {
	return (
		<blockquote class:list={{
			"bold":       bold,
			"italic":     italic,
			"very-fancy": bold && italic,
		}}>
			{lux.children}
		</blockquote>
	);
};

const Example: Lux.Component = () => {
	return (
		<>
			<FancyQuote>
				Don't drink and derive.
			</FancyQuote>
			<FancyQuote bold italic>
				6 was afraid of 7 because 7 8 9.
			</FancyQuote>
			<FancyQuoteWithObject>
				Are monsters good at math?
				Not unless you Count Dracula.
			</FancyQuoteWithObject>
			<FancyQuoteWithObject bold italic>
				I had an argument with a 90-degree angle.
				It turned out it was right.
			</FancyQuoteWithObject>
		</>
	);
};

export default Example;
