import { computeWeeklyBudget, sumPlannedHours, WeeklyAction, exceedsBudget } from "@/data/workload";
import { emitToChannel } from "@/sockets";

export class WeeklyPlanner extends Application {
	#actor: any;

	constructor(actor: any, options: any = {}) {
		super(options);
		this.#actor = actor;
	}

	static override get defaultOptions(): any {
		return foundry.utils.mergeObject(super.defaultOptions, {
			id: "eldergate-weekly-planner",
			classes: ["eldergate-app"],
			title: game.i18n.localize("EG.Button.WeeklyPlanner"),
			width: 600,
			height: 520,
			template: "templates/weekly-planner.hbs"
		});
	}

	override async getData(): Promise<any> {
		const flags = this.#actor?.getFlag?.("eldergate", "weekly") ?? { actions: [], allNightersThisWeek: 0, weekNumber: 1 };
		const enrollment = this.#actor?.getFlag?.("eldergate", "enrollment") ?? null;
		const budget = computeWeeklyBudget(enrollment);
		const planned = sumPlannedHours(flags.actions ?? []);
		const margin = Number(game.settings.get("eldergate", "weeklyWorkloadMarginHours")) || 0;
		const over = exceedsBudget(planned, budget.total, margin);
		const requireAttend = Boolean(game.settings.get("eldergate", "enforceAttendClass"));
		const hasAttend = (flags.actions ?? []).some((a: WeeklyAction) => a.category === "Academic" && /attend/i.test(a.name ?? ""));
		const canAddAllNighter = (Number(game.settings.get("eldergate", "maxAllNightersPerWeek")) || 5) > (flags.allNightersThisWeek || 0);
		return { flags, budget, planned, over, requireAttend, hasAttend, canAddAllNighter };
	}

	override activateListeners(html: JQuery): void {
		html.on("click", "[data-action='add-action']", () => this.#onAddAction(html));
		html.on("click", "[data-action='remove-action']", (ev: any) => this.#onRemoveAction(ev));
		html.on("change", "input, select", () => this.#captureForm(html));
		html.on("click", "[data-action='add-allnighter']", async () => this.#setAllNightersDelta(1));
		html.on("click", "[data-action='sub-allnighter']", async () => this.#setAllNightersDelta(-1));
		html.on("click", "[data-action='submit-planner']", async () => {
			const data = await this.getData();
			// Validation: exactly 3 actions
			if ((data.flags.actions?.length ?? 0) !== 3) {
				ui.notifications?.warn?.("Select exactly 3 actions.");
				return;
			}
			// Attend Class hint
			if (data.requireAttend && !data.hasAttend) {
				ui.notifications?.warn?.("Hint: One action should be Attend Class.");
			}
			await this.#actor.setFlag("eldergate", "weekly", data.flags);
			emitToChannel("planner:update", {
				actorId: this.#actor.id,
				weekNumber: data.flags.weekNumber,
				actions: data.flags.actions,
				allNightersThisWeek: data.flags.allNightersThisWeek
			});
			const summary = `Planned ${data.planned}h this week${data.over ? " (over budget)" : ""}.`;
			ChatMessage.create({ content: summary, whisper: [] });
			this.close();
		});
	}

	#captureForm(html: JQuery): void {
		const rows = Array.from(html[0].querySelectorAll?.("[data-row='action']") || []);
		const actions: WeeklyAction[] = rows.map((row: any) => ({
			id: row.dataset.id || crypto.randomUUID(),
			name: row.querySelector("input[name='name']")?.value || "",
			category: row.querySelector("select[name='category']")?.value || "Personal",
			hours: Number(row.querySelector("input[name='hours']")?.value || 0)
		}));
		const flags = this.#actor.getFlag("eldergate", "weekly") ?? { actions: [], allNightersThisWeek: 0, weekNumber: 1 };
		flags.actions = actions;
		this.#actor.setFlag("eldergate", "weekly", flags);
		this.render(false);
	}

	#onAddAction(html: JQuery): void {
		const container = html[0].querySelector?.("[data-section='actions']");
		if (!container) return;
		const div = document.createElement("div");
		div.setAttribute("data-row", "action");
		div.setAttribute("data-id", crypto.randomUUID());
		div.innerHTML = `
			<input type="text" name="name" placeholder="Action name" aria-label="Action name"/>
			<select name="category" aria-label="Action category">
				<option>Academic</option>
				<option>Extracurricular</option>
				<option>Personal</option>
			</select>
			<input type="number" name="hours" min="0" step="1" value="0" aria-label="Hours"/>
			<button type="button" data-action="remove-action" aria-label="Remove">×</button>
		`;
		container.appendChild(div);
	}

	#onRemoveAction(ev: any): void {
		const row = ev.currentTarget?.closest?.("[data-row='action']");
		row?.remove?.();
		this.render(false);
	}

	async #setAllNightersDelta(delta: number): Promise<void> {
		const flags = this.#actor.getFlag("eldergate", "weekly") ?? { actions: [], allNightersThisWeek: 0, weekNumber: 1 };
		const max = Number(game.settings.get("eldergate", "maxAllNightersPerWeek")) || 5;
		flags.allNightersThisWeek = Math.max(0, Math.min(max, (flags.allNightersThisWeek || 0) + delta));
		await this.#actor.setFlag("eldergate", "weekly", flags);
		this.render(false);
	}
}


