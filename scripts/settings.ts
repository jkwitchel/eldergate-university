export const ELDERGATE_NS = "eldergate" as const;

export function registerSettings(): void {
	const s = (key: string, data: any) => game.settings.register(ELDERGATE_NS, key, data);

	s("enforceAttendClass", {
		scope: "world",
		config: true,
		name: "Enforce Attend Class",
		hint: "Require one action each week to be Attend Class.",
		type: Boolean,
		default: true
	});

	s("maxAllNightersPerWeek", {
		scope: "world",
		config: true,
		name: "Max All-Nighters Per Week",
		hint: "Maximum number of all-nighters a student may take per week.",
		type: Number,
		default: 5
	});

	s("semesterPermanentThreshold", {
		scope: "world",
		config: true,
		name: "Semester Permanent Threshold",
		hint: "Cumulative semester all-nighters that risks a permanent consequence.",
		type: Number,
		default: 10
	});

	s("weeklyWorkloadMarginHours", {
		scope: "world",
		config: true,
		name: "Weekly Workload Margin (Hours)",
		hint: "Additional weekly hours beyond budget before warning triggers.",
		type: Number,
		default: 6
	});

	s("triCalendarPreset", {
		scope: "world",
		config: true,
		name: "Trimester Calendar Preset",
		hint: "Start in Spring, 10-week trimesters, optional breaks.",
		type: Object,
		default: {
			startSeason: "Spring",
			weeksPerTrimester: 10,
			breaks: []
		}
	});

	s("gradesDefaultWeights", {
		scope: "world",
		config: true,
		name: "Default Grade Weights",
		type: Object,
		default: { attendance: 20, homework: 30, exams: 30, projects: 20 }
	});

	s("legalitySchoolDefaults", {
		scope: "world",
		config: true,
		name: "Spell Legality Defaults",
		type: Object,
		default: { Elemental: "Available", Perception: "Available", Vitality: "Limited", Aether: "Available" }
	});

	// Array of rules: { matcher: { name?: string; school?: string; tag?: string }, category }
	s("legalityRules", {
		scope: "world",
		config: false,
		name: "Spell Legality Rules",
		type: Array,
		default: []
	});
}


