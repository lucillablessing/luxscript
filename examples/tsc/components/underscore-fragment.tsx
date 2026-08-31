import Lux, { _ } from "luxscript";

const UnderscoreFragment: Lux.Component = () => {
	return (
		<>
			<>
				<span>my children are</span>
				<span>spread</span>
				<span>across lines!</span>
			</>
			<_ _="~">
				<span>my children are</span>
				<span>not</span>
				<span>spread across lines!</span>
			</_>
		</>
	);
};

export default UnderscoreFragment;
export { UnderscoreFragment as Example };
