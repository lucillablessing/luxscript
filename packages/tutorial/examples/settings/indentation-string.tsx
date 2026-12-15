import Lux         from "@lux/luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const IndentationString: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ indentationString: "    " },
			{ indentationString: "" },
		]}>
			<p _="|">
				<em>hello with indentation, or without!</em>
			</p>
		</SettingDiff>
	);
};

export default IndentationString;
