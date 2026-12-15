import Lux, { Directives, Fragment, Picoparser } from "@lux/luxscript";



export const Picoparsed: Lux.Component<{
	"from"?: Parameters<typeof Picoparser.from>[0];
}, string> = ({ from }, lux) => {
	const children = lux.children;
	const parsed   = children.map(Picoparser.from(from ?? {}));
	return (
		<Fragment {...Directives.withAnnotationPlus(lux.directives, "~")}>
			{parsed}
		</Fragment>
	);
};
