export class ClassBuilder extends Application {
	static override get defaultOptions(): any {
		return foundry.utils.mergeObject(super.defaultOptions, {
			id: "eldergate-class-builder",
			classes: ["eldergate-app"],
			title: "Class Builder & Roster",
			width: 760,
			height: 640,
			template: "templates/class-builder.hbs"
		});
	}

	override async getData(): Promise<any> {
		return { classes: [] };
	}

	override activateListeners(html: JQuery): void {
		html.on("click", "[data-action='export-csv']", () => {
			const csv = "student,attendance,homework,exams,projects,letter\n"; // scaffold
			const blob = new Blob([csv], { type: "text/csv" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url; a.download = "eldergate-grades.csv"; a.click();
			URL.revokeObjectURL(url);
		});
	}
}


