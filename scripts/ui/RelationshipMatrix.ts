export class RelationshipMatrix extends Application {
	static override get defaultOptions(): any {
		return foundry.utils.mergeObject(super.defaultOptions, {
			id: "eldergate-relationship-matrix",
			classes: ["eldergate-app"],
			title: game.i18n.localize("EG.Button.RelationshipMatrix"),
			width: 720,
			height: 600,
			template: "templates/relationship-matrix.hbs"
		});
	}
}


