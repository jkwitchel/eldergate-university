export type LegalityCategory = "Available" | "Limited" | "Restricted" | "Illegal";

export type SpellTagRule = {
	matcher: { name?: string; school?: string; tag?: string };
	category: LegalityCategory;
	exceptions?: { school?: string[] };
};

export function classifySpell(spell: { name?: string; school?: string; traits?: string[] }, rules: SpellTagRule[]): LegalityCategory | null {
	for (const r of rules) {
		if (r.matcher.name && spell.name && spell.name.toLowerCase() === r.matcher.name.toLowerCase()) return r.category;
		if (r.matcher.school && spell.school && spell.school === r.matcher.school) return r.category;
		if (r.matcher.tag && spell.traits?.some((t) => t === r.matcher.tag)) return r.category;
	}
	return null;
}


