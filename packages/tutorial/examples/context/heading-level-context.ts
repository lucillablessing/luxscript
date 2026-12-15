import { createContext } from "@lux/luxscript";

type Level = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingLevelContext = {
	"level": Level;
};

export function next(level: Level): Level {
	// sadly we can't have `Math.min(level + 1, 6)`
	// nor `level === 6 ? 6 : level + 1`
	// because in both cases the return type is inferred as `number`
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
} = createContext<HeadingLevelContext>("headingLevel");

export default HeadingLevelContextLayer;
