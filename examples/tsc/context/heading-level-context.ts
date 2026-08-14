import { createContext } from "luxscript";

type Level = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingLevelContext = {
	level: Level;
};

export function next(level: Level): Level {
	return (
		level === 1 ? 2 :
		level === 2 ? 3 :
		level === 3 ? 4 :
		level === 4 ? 5 :
		6
	);
}

export const {
	use:   useHeadingLevelContext,
	layer: HeadingLevelContextLayer,
} = createContext<HeadingLevelContext>();

export default HeadingLevelContextLayer;
