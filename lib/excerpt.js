// Plain-text fallbacks for meta descriptions, derived from Markdown source.
export function truncate(text, max = 160) {
	const clean = String(text ?? "").replace(/\s+/g, " ").trim();
	if (clean.length <= max) return clean;

	const cut = clean.slice(0, max);
	const lastSpace = cut.lastIndexOf(" ");
	const body = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
	return `${body.replace(/[\s,.;:!?-]+$/, "")}...`;
}

export function excerptFromMarkdown(raw, max = 160) {
	let text = String(raw ?? "").replace(/^\uFEFF/, "");

	// YAML front matter
	text = text.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/, "");
	// Fenced code blocks and HTML comments
	text = text.replace(/```[\s\S]*?```/g, " ").replace(/~~~[\s\S]*?~~~/g, " ");
	text = text.replace(/<!--[\s\S]*?-->/g, " ");
	// Images then links
	text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, " ");
	text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
	// Block-level Markdown markers
	text = text.replace(/^\s{0,3}#{1,6}\s+/gm, "");
	text = text.replace(/^\s{0,3}>\s?/gm, "");
	text = text.replace(/^\s{0,3}([-*+]|\d+\.)\s+/gm, "");
	// Inline HTML and emphasis/code markers
	text = text.replace(/<[^>]+>/g, " ");
	text = text.replace(/[`*_~]/g, "");

	return truncate(text, max);
}
