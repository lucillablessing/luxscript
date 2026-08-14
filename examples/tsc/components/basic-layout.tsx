import Lux, { Doctype } from "luxscript";

const BasicLayout: Lux.Component = (_, lux) => {
	return (
		<>
			<Doctype/>
			<html>
				<head>
					<meta charset="utf-8" />
				</head>
				<body>
					{lux.children}
				</body>
			</html>
		</>
	);
};

export const Example: Lux.Component = () => {
	return <BasicLayout>Hello World!</BasicLayout>;
};

export default BasicLayout;
