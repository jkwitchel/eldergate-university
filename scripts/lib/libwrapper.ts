export function registerLibWrapperHooks(): void {
	const libWrapper = (globalThis as any).libWrapper;
	if (!libWrapper) {
		console.info("Eldergate: libWrapper not available; using standard hooks only.");
		return;
	}

	// Post-hook ChatMessage HTML generation to append legality footer if present
	try {
		libWrapper.register(
			"eldergate-university",
			"ChatMessage.prototype.getHTML",
			function (this: any, wrapped: Function, ...args: any[]) {
				// Call original
				const html = wrapped.call(this, ...args);
				try {
					const category = this?.flags?.eldergate?.spellCategory ?? null;
					if (category) {
						const footer = document.createElement("div");
						footer.classList.add("eldergate-spell-footer");
						footer.textContent = game.i18n.format("EG.Spell.Warning", { category });
						html.querySelector?.(".message-content")?.appendChild(footer);
					}
				} catch (_) {}
				return html;
			},
			"WRAPPER"
		);
	} catch (err) {
		console.error("Eldergate: libWrapper chat hook failed", err);
	}
}


