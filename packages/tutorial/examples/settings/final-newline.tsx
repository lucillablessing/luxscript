import Lux         from "luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const FinalNewline: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ finalNewline: true },
			{ finalNewline: false },
		]}>
			<p>Hello World!</p>
		</SettingDiff>
	);
};

export default FinalNewline;
