import Lux, { Each, Fragment }           from "@lux/luxscript";
import { FakeHeadingAlignerContextLayer,
         FakeTocContextLayer,
         useFakeHeadingAlignerContext,
         useFakeTocContext }             from "../helpers/contexts.ts";
import { FakeHeadingAlignerTraverser,
         FakeTocTraverser }              from "../helpers/traversers.ts";



export const AlignableH2: Lux.Component<{}, string> = async (_, lux) => {
	try {
		const { alignments } = await useFakeHeadingAlignerContext(lux);
		const children       = lux.children;
		const alignment      = alignments.get(children.join(""));
		return (
			<h2 class:list={alignment}>{children}</h2>
		);
	} catch {
		return null;
	}
};


export const ApplyFakeHeadingAligner: Lux.Component = async (_, lux) => {
	const traverser = new FakeHeadingAlignerTraverser();
	await traverser.traverse(lux.children);
	const alignments = traverser.state;
	return (
		<FakeHeadingAlignerContextLayer value={{ "alignments": alignments }}>
			{lux.children}
		</FakeHeadingAlignerContextLayer>
	);
};


export const ApplyFakeToc: Lux.Component = async (_, lux) => {
	const traverser = new FakeTocTraverser();
	await traverser.traverse(lux.children);
	const toc = traverser.state;
	return (
		<FakeTocContextLayer value={{ "toc": toc }}>
			{lux.children}
		</FakeTocContextLayer>
	);
};


export const Toc: Lux.Component = async (_, lux) => {
	try {
		const { toc } = await useFakeTocContext(lux);
		return (
			<ol start={0}>
				<Each in={toc}>{({ "it": contents }) => (
					<li>{contents}</li>
				)}</Each>
			</ol>
		);
	} catch {
		return null;
	}
};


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
