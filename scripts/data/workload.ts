export type WeeklyAction = {
	id: string;
	name: string;
	category: "Academic" | "Extracurricular" | "Personal";
	hours: number;
};

export type EnrollmentInfo = {
	trimesterId: string;
	classes: Array<{ id: string; title: string; credits: 1 | 2 | 3 | 4 }>;
};

export function computeWeeklyBudget(enrollment: EnrollmentInfo | null): { inClass: number; homework: number; total: number } {
	if (!enrollment) return { inClass: 0, homework: 0, total: 0 };
	let inClass = 0;
	let homework = 0;
	for (const c of enrollment.classes) {
		// 1 credit = 4 hours/week -> assume 1 in-class, 3 homework per credit block of 1
		const multiplier = c.credits;
		inClass += 1 * multiplier;
		homework += 3 * multiplier;
	}
	return { inClass, homework, total: inClass + homework };
}

export function sumPlannedHours(actions: WeeklyAction[]): number {
	return actions.reduce((acc, a) => acc + Math.max(0, a.hours || 0), 0);
}

export function exceedsBudget(totalPlanned: number, budget: number, marginHours: number): boolean {
	return totalPlanned > budget + marginHours;
}


