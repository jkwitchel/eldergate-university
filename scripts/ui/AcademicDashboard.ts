export class AcademicDashboard extends Application {
	static override get defaultOptions(): any {
		return foundry.utils.mergeObject(super.defaultOptions, {
			id: "eldergate-dashboard",
			classes: ["eldergate-app"],
			title: game.i18n.localize("EG.App.Title"),
			width: 700,
			height: 600,
			template: "templates/academic-dashboard.hbs"
		});
	}

	override async getData(): Promise<any> {
		// Read-only cards; planned hours and all-nighters from actor flags
		const actor = game.user?.character ?? null;
		const weekly = actor?.getFlag?.("eldergate", "weekly") ?? { actions: [], allNightersThisWeek: 0, weekNumber: 1 };
		const enrollment = actor?.getFlag?.("eldergate", "enrollment") ?? null;
		return { weekly, enrollment };
	}

	override activateListeners(html: JQuery): void {
		html.on("click", "[data-action='open-planner']", () => {
			const actor = game.user?.character;
			if (!actor) return;
			import("@/ui/WeeklyPlanner").then((m) => new m.WeeklyPlanner(actor).render(true));
		});
	}
}


