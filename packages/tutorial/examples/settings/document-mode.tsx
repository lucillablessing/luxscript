import Lux, { _ }  from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const DocumentMode: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ documentMode: "html" },
			{ documentMode: "text" },
		]}>
			<_ _="~">I sometimes escape my {"<"} sign</_>
		</SettingDiff>
	);
};

export default DocumentMode;
