import Lux, { Doctype } from "luxscript";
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
