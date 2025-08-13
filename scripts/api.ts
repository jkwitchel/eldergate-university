export const API = {
	async openDashboard(): Promise<void> {
		const mod = await import("@/ui/AcademicDashboard");
		new mod.AcademicDashboard().render(true);
	},
	async openPlanner(actor: any): Promise<void> {
		const mod = await import("@/ui/WeeklyPlanner");
		new mod.WeeklyPlanner(actor).render(true);
	}
};

export type EldergateAPI = typeof API;


