import Lux, { unsafe } from "luxscript";
import Blank           from "../components/blank.tsx";



const StringContents: Lux.Component<{}, string> = async (_, lux) => {
	const children = lux.children;
	const contents = (
		children
		.join("")
		.replace(/\r?\n$/, "")
		.split(/\r?\n/)
		.map(it => (
			it === "" ?
			<Blank/> :
			unsafe(html => html(it))
		))
	);
	return (
		<>{contents}</>
	);
};

export default StringContents;
