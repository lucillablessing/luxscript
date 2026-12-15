import Lux, { _, Directives, Renderer, unsafe } from "@lux/luxscript";



namespace SettingDiff {
	export type Props = {
		"settings": Lux.Settings[];
	};
}

const SettingDiff: Lux.Component<SettingDiff.Props> = async ({
	"settings": settingses,
}, lux) => {
	const rendereds = await Promise.all(settingses.map(settings => (
		Renderer.render(lux.children, settings)
	)));
	const lineses   = rendereds.map(rendered => rendered.split(/\r?\n/));
	const maxLength = Math.max(...lineses.flat().map(line => line.length));
	const prologue  = "\u256d" + "\u2500".repeat(maxLength + 2) + "\u256e";
	const inlogue   = "\u251c" + "\u2500".repeat(maxLength + 2) + "\u2524";
	const epilogue  = "\u2570" + "\u2500".repeat(maxLength + 2) + "\u256f";
	const contents  = (
		lineses
		.map(lines => lines.map(line => (
			`\u2502 ${line.padEnd(maxLength, " ")} \u2502`
		)))
		.flatMap((lines, index) => (
			index !== 0 ? [inlogue, ...lines] : lines
		))
	);
	return unsafe(html => (
		<_ {...Directives.withAnnotationPlus(lux.directives, "|")}>
			{html(prologue)}
			{contents.map(html)}
			{html(epilogue)}
		</_>
	));
};

export default SettingDiff;
