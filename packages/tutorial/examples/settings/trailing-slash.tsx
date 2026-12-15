import Lux         from "@lux/luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const TrailingSlash: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ trailingSlash: "compact" },
			{ trailingSlash: "comfortable" },
			{ trailingSlash: "spacious" },
		]}>
			<>
				<br/>
				<img alt="" src="/fake.jpg" />
			</>
		</SettingDiff>
	);
};

export default TrailingSlash;
