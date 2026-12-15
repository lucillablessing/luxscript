import Lux, { Each } from "@lux/luxscript";
import Picoparsed    from "../components/picoparsed.tsx";

type Project = { "title": string, "blurb": string };

const Projects: Lux.Page = () => {
	const projectsList = (
		Object.entries<Project>(projects)
		.toSorted(([a, ], [b, ]) => a < b ? -1 : a > b ? 1 : 0)
		.map(([, value]) => value)
	);
	return (
		<Each in={projectsList}>{({ it: project }) => (
			<>
				<h2>{project["title"]}</h2>
				<Picoparsed>{project["blurb"]}</Picoparsed>
			</>
		)}</Each>
	);
};

const projects: Record<string, Project> = {
	"luxscript": {
		"title": "luxscript",
		"blurb": "I made an <Bold>amazing</Bold> minimal SSG.",
	},
	"some-other-project": {
		"title": "Some Other Project",
		"blurb": "I did something <Emphasis>else</Emphasis> for once!",
	},
} as const;

export default Projects;
