import { ChapterKey } from "../helpers/types.ts";



const nextChapters: Record<ChapterKey, ChapterKey | undefined> = {
	"00":     "01",
	"01":     "02",
	"02":     "03",
	"03":     "04",
	"04":     "05",
	"05":     "06",
	"06":     "07",
	"07":     "08",
	"08":     "09",
	"09":     "10",
	"10":     "11",
	"11":     "12",
	"12":     "13",
	"13":     "14",
	"14":     "15",
	"15":     "16",
	"16":     "17",
	"17":     "18",
	"18":     undefined,
	"readme": undefined,
} as const;

const previousChapters: Record<ChapterKey, ChapterKey | undefined> = {
	"00":     undefined,
	"01":     "00",
	"02":     "01",
	"03":     "02",
	"04":     "03",
	"05":     "04",
	"06":     "05",
	"07":     "06",
	"08":     "07",
	"09":     "08",
	"10":     "09",
	"11":     "10",
	"12":     "11",
	"13":     "12",
	"14":     "13",
	"15":     "14",
	"16":     "15",
	"17":     "16",
	"18":     "17",
	"readme": undefined,
} as const;


export function nextChapter(chapter: ChapterKey): ChapterKey | undefined {
	return nextChapters[chapter];
}


export function previousChapter(chapter: ChapterKey): ChapterKey | undefined {
	return previousChapters[chapter];
}
