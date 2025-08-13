export type GradeWeights = { attendance: number; homework: number; exams: number; projects: number };
export type GradeInputs = { attendancePct: number; homeworkPct: number; examsPct: number; projectsPct: number };

export function suggestLetterGrade(inputs: GradeInputs, weights: GradeWeights): "A" | "B" | "C" | "D" | "F" {
	const score =
		(inputs.attendancePct ?? 0) * (weights.attendance ?? 0) +
		(inputs.homeworkPct ?? 0) * (weights.homework ?? 0) +
		(inputs.examsPct ?? 0) * (weights.exams ?? 0) +
		(inputs.projectsPct ?? 0) * (weights.projects ?? 0);
	const n = score / 100;
	if (n >= 0.9) return "A";
	if (n >= 0.8) return "B";
	if (n >= 0.7) return "C";
	if (n >= 0.6) return "D";
	return "F";
}


