import path from "node:path/posix";

const Dirname       = import.meta.dirname;
const Root          = path.resolve(Dirname, "..", "..", "..");
const Tutorial      = path.resolve(Root, "tutorial");
const TutorialRoot  = path.resolve(Root, "packages", "tutorial");
const TutorialPages = path.resolve(TutorialRoot, "pages");

export default {
	"root":          Root,
	"tutorial":      Tutorial,
	"tutorialPages": TutorialPages,
	"tutorialRoot":  TutorialRoot,
} as const;
