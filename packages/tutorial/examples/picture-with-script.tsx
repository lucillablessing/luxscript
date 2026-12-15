import Lux from "@lux/luxscript";

const Picture: Lux.Component = () => {
	return (
		<>
			<picture>
				<source src="./hero.webp" />
				<img src="./hero.png"></img>
			</picture>
			<script src="./something.js" />
		</>
	);
};

export default Picture;
