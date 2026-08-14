import Lux, { Doctype } from "luxscript";

const Hello = () => {
	return (
		<>
			<Doctype/>
			<html>
				<head>
					<meta charset="utf-8" />
				</head>
				<body>
					<samp>Hello World!</samp>
				</body>
			</html>
		</>
	);
};

export default Hello;
export { Hello as Example };
