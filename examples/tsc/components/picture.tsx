import Lux from "luxscript";

const Picture: Lux.Component = () => {
	return (
		<picture>
			<source src="./hero.webp" />
			<img src="./hero.png" />
		</picture>
	);
};

export default Picture;
export { Picture as Example };
