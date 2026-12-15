import Lux         from "@lux/luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const HtmlVoidTrailingSlash: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ htmlVoidTrailingSlash: true },
			{ htmlVoidTrailingSlash: false },
		]}>
			<p _="~">some<br/>line<br/>breaks</p>
		</SettingDiff>
	);
};

export default HtmlVoidTrailingSlash;
