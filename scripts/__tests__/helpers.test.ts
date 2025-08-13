import { describe, it, expect } from 'vitest';
import { computeWeeklyBudget, sumPlannedHours, exceedsBudget } from '@/data/workload';
import { suggestLetterGrade } from '@/data/grades';

describe('workload', () => {
	it('computes weekly budget for 3x3 credits', () => {
		const b = computeWeeklyBudget({ trimesterId: 't1', classes: [
			{ id: 'a', title: 'A', credits: 3 },
			{ id: 'b', title: 'B', credits: 3 },
			{ id: 'c', title: 'C', credits: 3 },
		] });
		expect(b.inClass).toBe(9);
		expect(b.homework).toBe(27);
		expect(b.total).toBe(36);
	});

	it('sums planned hours', () => {
		expect(sumPlannedHours([{ id: '1', name: 'x', category: 'Academic', hours: 3 }])).toBe(3);
	});

	it('exceedsBudget works', () => {
		expect(exceedsBudget(43, 36, 6)).toBe(false);
		expect(exceedsBudget(43, 36, 5)).toBe(true);
	});
});

describe('grades', () => {
	it('suggests letter grade', () => {
		const g = suggestLetterGrade({ attendancePct: 100, homeworkPct: 100, examsPct: 80, projectsPct: 80 }, { attendance: 20, homework: 30, exams: 30, projects: 20 });
		expect(g).toBe('A');
	});
});


