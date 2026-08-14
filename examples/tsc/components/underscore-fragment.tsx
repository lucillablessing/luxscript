import Lux, { _ } from "luxscript";

const UnderscoreFragment: Lux.Component = () => {
	return (
		<>
			<>
				my children are
				<b>spread</b>
				across lines!
			</>
			<_ _="~">
				my children are
				<b _="<>">not</b>
				spread across lines!
			</_>
		</>
	);
};

export default UnderscoreFragment;
export { UnderscoreFragment as Example };
