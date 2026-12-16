// Lowercase, ASCII-ish URL slugs. Used for /blog/<slug>/ URLs.
export function slugify(input) {
	return String(input ?? "")
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/['’]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}
