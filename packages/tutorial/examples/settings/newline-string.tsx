import Lux, { _ }  from "@lux/luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const NewlineString: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ newlineString: "\n" },
			{ newlineString: "" },
		]}>
			<_ _="|">
				<>char</>
				<>table</>
			</_>
		</SettingDiff>
	);
};

export default NewlineString;
