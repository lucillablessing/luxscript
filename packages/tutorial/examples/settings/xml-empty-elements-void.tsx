import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const XmlEmptyElementsVoid: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ xmlEmptyElementsVoid: true },
			{ xmlEmptyElementsVoid: false },
		]}>
			<svg>
				<rect x="0" y="0" width="10" height="10" />
			</svg>
		</SettingDiff>
	);
};

export default XmlEmptyElementsVoid;
