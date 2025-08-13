export const ELDERGATE_CHANNEL = "eldergate" as const;

type PlannerUpdate = { actorId: string; weekNumber: number; actions: any[]; allNightersThisWeek: number };
type ClassGradeUpdate = { classId: string; actorId: string; grade: any };
type LedgerUpdate = { updates: any };
type WeekAdvance = { trimesterId: string; newWeekNumber: number };

export function registerSockets(): void {
	const socketlib = (globalThis as any).SocketLib;
	if (!socketlib) {
		console.error("Eldergate: SocketLib not found; socket features disabled");
		return;
	}

	const channel = socketlib.registerModule(ELDERGATE_CHANNEL);
	channel.register("planner:update", onPlannerUpdate);
	channel.register("class:gradeUpdate", onClassGradeUpdate);
	channel.register("ledger:spellTagsUpdate", onLedgerUpdate);
	channel.register("week:advance", onWeekAdvance);
}

function onPlannerUpdate(payload: PlannerUpdate): void {
	ui?.notifications?.info?.("Eldergate: Planner updated");
	Hooks?.callAll?.("eldergate:planner:update", payload);
}

function onClassGradeUpdate(payload: ClassGradeUpdate): void {
	Hooks?.callAll?.("eldergate:class:gradeUpdate", payload);
}

function onLedgerUpdate(payload: LedgerUpdate): void {
	Hooks?.callAll?.("eldergate:ledger:spellTagsUpdate", payload);
}

function onWeekAdvance(payload: WeekAdvance): void {
	Hooks?.callAll?.("eldergate:week:advance", payload);
}

export function emitToChannel<T = any>(event: string, data: T): void {
	const socketlib = (globalThis as any).SocketLib;
	if (!socketlib) return;
	socketlib.emitForEveryone(ELDERGATE_CHANNEL, event, data);
}


