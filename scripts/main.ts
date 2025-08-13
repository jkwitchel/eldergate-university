import { registerSettings } from "@/settings";
import { registerSockets } from "@/sockets";
import { API } from "@/api";
import { registerLibWrapperHooks } from "@/lib/libwrapper";

function isGM(): boolean {
	return Boolean(game.user?.isGM);
}

function registerMacros(): void {
	const want = [
		{ name: game.i18n.localize("EG.Button.Dashboard"), command: "game.modules.get('eldergate-university')?.api?.openDashboard()" },
		{ name: game.i18n.localize("EG.Button.WeeklyPlanner"), command: "const a=game.user?.character; if(a) game.modules.get('eldergate-university')?.api?.openPlanner(a)" },
		{ name: game.i18n.localize("EG.Button.RelationshipMatrix"), command: "import('/scripts/ui/RelationshipMatrix').then(m=>new m.RelationshipMatrix().render(true))" },
		{ name: game.i18n.localize("EG.Button.DeansConsole"), command: "import('/scripts/ui/DeansConsole').then(m=>new m.DeansConsole().render(true))" },
		{ name: game.i18n.localize("EG.Button.SpellLedger"), command: "import('/scripts/ui/SpellLedger').then(m=>new m.SpellLedger().render(true))" }
	];
	for (const m of want) {
		const exists = game.macros?.find((x: any) => x?.name === m.name);
		if (!exists) {
			Macro.create({ name: m.name, type: "script", scope: "global", command: m.command, img: "icons/skills/social/intimidation-impressing.webp" });
		}
	}
}

function appendLegalityFooter(html: JQuery, message: any): void {
	try {
		const isSpell = Boolean(message?.flags?.pf2e?.item?.type === "spell" || message?.flags?.pf2e?.casting);
		if (!isSpell) return;
		// Derive category from rules/settings when PF2e flags are present
		let category = message?.flags?.eldergate?.spellCategory ?? null;
		if (!category) {
			const item = message?.flags?.pf2e?.item || {};
			const rules = game.settings.get("eldergate", "legalityRules") || [];
			const school = item?.school ?? item?.system?.school?.value;
			const traits = item?.traits ?? item?.system?.traits?.value ?? [];
			for (const r of rules) {
				if (r.matcher?.name && item?.name && item.name.toLowerCase() === r.matcher.name.toLowerCase()) { category = r.category; break; }
				if (r.matcher?.school && school && school === r.matcher.school) { category = r.category; break; }
				if (r.matcher?.tag && traits?.includes?.(r.matcher.tag)) { category = r.category; break; }
			}
		}
		if (!category) return;
		const footer = document.createElement("div");
		footer.classList.add("eldergate-spell-footer");
		const txt = game.i18n.format("EG.Spell.Warning", { category });
		footer.textContent = txt;
		html[0]?.querySelector?.(".message-content")?.appendChild(footer);
	} catch (err) {
		console.error("Eldergate footer error", err);
	}
}

function addLegalityDots(sheet: any, html: JQuery): void {
	try {
		const nodes = html[0]?.querySelectorAll?.('[data-item-type="spell"] .item-name');
		if (!nodes) return;
		nodes.forEach((n: Element) => {
			const dot = document.createElement("span");
			dot.className = "eldergate-badge";
			dot.title = "Spell Legality";
			const name = (n as HTMLElement)?.innerText?.trim?.() || "";
			const itemEl = n.closest?.('[data-item-id]');
			const itemId = itemEl?.getAttribute?.('data-item-id');
			let school = undefined; let traits: string[] = [];
			try { school = (sheet.actor?.items?.get?.(itemId))?.system?.school?.value; traits = (sheet.actor?.items?.get?.(itemId))?.system?.traits?.value ?? []; } catch (_) {}
			const rules = game.settings.get("eldergate", "legalityRules") || [];
			let category: string | null = null;
			for (const r of rules) {
				if (r.matcher?.name && name && name.toLowerCase() === r.matcher.name.toLowerCase()) { category = r.category; break; }
				if (r.matcher?.school && school && school === r.matcher.school) { category = r.category; break; }
				if (r.matcher?.tag && traits?.includes?.(r.matcher.tag)) { category = r.category; break; }
			}
			const color = category === 'Illegal' ? '#c0392b' : category === 'Restricted' ? '#e67e22' : category === 'Limited' ? '#f1c40f' : 'var(--eg-accent)';
			dot.style.background = color;
			n.appendChild(dot);
		});
	} catch (err) {
		console.error("Eldergate dots error", err);
	}
}

Hooks.once("init", () => {
	registerSettings();
});

Hooks.once("ready", () => {
	registerSockets();
	(game.modules.get("eldergate-university") as any).api = API;
	registerMacros();

	registerLibWrapperHooks();
	Hooks.on("renderChatMessage", (message: any, html: JQuery) => appendLegalityFooter(html, message));
	Hooks.on("renderActorSheet", (sheet: any, html: JQuery) => addLegalityDots(sheet, html));
});


