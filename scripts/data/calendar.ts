export type BreakDef = { name: string; week: number };
export type TriCalendar = { startSeason: "Spring" | "Summer" | "Autumn" | "Winter"; weeksPerTrimester: number; breaks: BreakDef[] };

export function generateWeekNames(config: TriCalendar): string[] {
	const names: string[] = [];
	for (let i = 1; i <= config.weeksPerTrimester; i++) {
		names.push(`Week ${i}`);
	}
	for (const b of config.breaks) {
		names[b.week - 1] = `${names[b.week - 1]} (Break: ${b.name})`;
	}
	return names;
}


