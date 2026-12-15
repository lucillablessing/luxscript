import Lux, { unsafe } from "@lux/luxscript";
import Blank           from "../components/blank.tsx";



const StringContents: Lux.Component<{}, string> = (_, lux) => {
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
