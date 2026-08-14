import Lux from "luxscript";

const Visua11yHidden: Lux.Component = (_, lux) => {
	// https://css-tricks.com/inclusively-hidden
	return (
		<span style:set={{
			clip_path:   "inset(50%)",
			overflow:    "hidden",
			position:    "absolute",
			white_space: "nowrap",
			width:       "1px",
			height:      "1px",
		}}>
			{lux.children}
		</span>
	);
};

export const Example: Lux.Component = () => {
	return (
		<Visua11yHidden>
			Only non-visual browsers can see this
		</Visua11yHidden>
	);
};

export default Visua11yHidden;
