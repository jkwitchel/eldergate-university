export class SpellLedger extends Application {
	static override get defaultOptions(): any {
		return foundry.utils.mergeObject(super.defaultOptions, {
			id: "eldergate-spell-ledger",
			classes: ["eldergate-app"],
			title: game.i18n.localize("EG.Button.SpellLedger"),
			width: 700,
			height: 600,
			template: "templates/spell-ledger.hbs"
		});
	}

	override async getData(): Promise<any> {
		const rules = game.settings.get("eldergate", "legalityRules") || [];
		return { rules };
	}

	override activateListeners(html: JQuery): void {
		html.on("click", "[data-action='add-rule']", async () => {
			const rules = Array.from(game.settings.get("eldergate", "legalityRules") || []);
			rules.push({ matcher: { name: "" }, category: "Restricted" });
			await game.settings.set("eldergate", "legalityRules", rules);
			this.render(false);
		});
	}
}


