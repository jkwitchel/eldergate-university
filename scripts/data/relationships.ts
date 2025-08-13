export type Relationship = {
	affinity: number; // -100..+100
	status?: "Friend" | "Rival" | "Mentor" | "Advisor" | null;
	notes?: string;
	lastWeekTouched?: number;
};

export type RelationshipsMap = Record<string, Relationship>;

export function clampAffinity(value: number): number {
	return Math.max(-100, Math.min(100, Math.round(value)));
}


