import Lux         from "@lux/luxscript";
import SettingDiff from "../../components/setting-diff.tsx";

const AdditionalEscapes: Lux.Component = () => {
	return (
		<SettingDiff settings={[
			{ additionalEscapes: {} },
			{ additionalEscapes: { ">": "&gt;" } },
		]}>
			<h2 _="~">
				the <code>{"<p>"}</code> element
			</h2>
		</SettingDiff>
	);
};

export default AdditionalEscapes;
