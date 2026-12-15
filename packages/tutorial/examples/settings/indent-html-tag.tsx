import Lux         from "@lux/luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const IndentHtmlTag: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ indentationString: "    ", indentHtmlTag: true },
			{ indentationString: "    ", indentHtmlTag: false },
		]}>
			<html _="|">
				<body _="|">
					hello indented once or twice!
				</body>
			</html>
		</SettingDiff>
	);
};

export default IndentHtmlTag;
