import Lux, { Fragment } from "luxscript";



export const Traversed: Lux.Component<{
	"with": InstanceType<typeof Lux.Traverser<Lux.ChildrenType>>;
}> = async ({ "with": traverser }, lux) => {
	const children = lux.children;
	await traverser.traverse(children);
	const state = traverser.state;
	return (
		<Fragment {...lux.directives}>
			{state}
		</Fragment>
	);
};
