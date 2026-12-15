import Lux         from "@lux/luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const XmlEmptyElementsVoid: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ indentationString: "    ", xmlEmptyElementsVoid: true },
			{ indentationString: "    ", xmlEmptyElementsVoid: false },
		]}>
			<svg>
				<rect x="0" y="0" width="10" height="10" />
			</svg>
		</SettingDiff>
	);
};

export default XmlEmptyElementsVoid;
