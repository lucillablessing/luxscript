import Lux        from "luxscript";
import Picoparsed from "./picoparsed.tsx";
import projects   from "../data/projects.json" with { type: "json" };

type Project = typeof projects[keyof typeof projects];

const Projects: Lux.Component = () => {
	const renderedProjects = (
		Object.entries<Project>(projects)
		.toSorted(([a, ], [b, ]) => a < b ? -1 : a > b ? 1 : 0)
		.map(([, project]) => (
			<>
				<h2>{project.title}</h2>
				<Picoparsed>{project.blurb}</Picoparsed>
			</>
		))
	);
	return <>{renderedProjects}</>;
};

export default Projects;
export { Projects as Example };
