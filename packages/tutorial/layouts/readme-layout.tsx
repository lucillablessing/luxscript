import Lux                      from "@lux/luxscript";
import PagesContext             from "../contexts/pages-context.ts";
import SinglePageContext,
       { useSinglePageContext } from "../contexts/single-page-context.ts";



namespace ReadmeLayout {
	export type Props = {
		"here": string;
	};
}

const ReadmeLayoutInner: Lux.Component = async (_, lux) => {
	const { title } = await useSinglePageContext(lux);
	return (
		<>
			<h1>{title}</h1>
			{lux.children}
		</>
	);
};

const ReadmeLayout: Lux.Layout<ReadmeLayout.Props> = ({
	here,
}, lux) => {
	return (
		<PagesContext>
			<SinglePageContext chapter="readme" here={here}>
				<ReadmeLayoutInner>
					{lux.children}
				</ReadmeLayoutInner>
			</SinglePageContext>
		</PagesContext>
	);
};

export default ReadmeLayout;
