import Lux                        from "@lux/luxscript";
import HeadingLevelContextLayer,
       { next,
         useHeadingLevelContext } from "./context/heading-level-context.ts";

export const Heading: Lux.Component = async (_, lux) => {
	try {
		const { level } = await useHeadingLevelContext(lux);
		const HeadingTag: `h${1 | 2 | 3 | 4 | 5 | 6}` = `h${level}`;
		return <HeadingTag>{lux.children}</HeadingTag>;
	} catch {
		return (
			<h2>
				Warning: Outside of context!{" "}
				{lux.children}
			</h2>
		);
	}
};

export const Section: Lux.Component = async (_, lux) => {
	try {
		const { level } = await useHeadingLevelContext(lux);
		const nextLevel = next(level);
		return (
			<HeadingLevelContextLayer value={{ level: nextLevel }}>
				<section>
					{lux.children}
				</section>
			</HeadingLevelContextLayer>
		);
	} catch {
		return (
			<HeadingLevelContextLayer value={{ level: 2 }}>
				<section>
					{lux.children}
				</section>
			</HeadingLevelContextLayer>
		);
	}
};

const Example: Lux.Component = () => {
	return (
		<>
			<Section>
				<Heading>This is a level 2 heading!</Heading>
				<Section>
					<Heading>This is a level 3 heading!</Heading>
				</Section>
			</Section>
			<Heading>This heading component will break</Heading>
		</>
	);
};

export default Example;
