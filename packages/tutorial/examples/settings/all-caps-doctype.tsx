import Lux, { Doctype } from "@lux/luxscript";
import SettingDiff      from "../../components/setting-diff.tsx";

const AllCapsDoctype: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ allCapsDoctype: true },
			{ allCapsDoctype: false },
		]}>
			<Doctype/>
		</SettingDiff>
	);
};

export default AllCapsDoctype;
