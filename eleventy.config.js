const dateFormatter = new Intl.DateTimeFormat("en-US", {
	year: "numeric",
	month: "long",
	day: "numeric",
	timeZone: "UTC",
});

export default function (eleventyConfig) {
	// Blog posts, newest first, drafts excluded
	eleventyConfig.addCollection("posts", (collectionApi) =>
		collectionApi
			.getFilteredByTag("posts")
			.filter((item) => item.data.draft !== true)
			.sort((a, b) => b.date - a.date),
	);

	// Markdown tweaks
	eleventyConfig.amendLibrary("md", (md) => md.set({ linkify: true }));

	// Everything already on the site is copied through untouched
	eleventyConfig.addPassthroughCopy({
		"404.html": "404.html",
		"favicon.ico": "favicon.ico",
		"88x31.gif": "88x31.gif",
		"88x31_static.gif": "88x31_static.gif",
		"pgp.txt": "pgp.txt",
		"robots.txt": "robots.txt",
		"_headers": "_headers",
		"files": "files",
		".well-known": ".well-known",
	});

	// Filters
	eleventyConfig.addFilter("isoDate", (date) =>
		new Date(date).toISOString().slice(0, 10),
	);

	eleventyConfig.addFilter("readableDate", (date) =>
		dateFormatter.format(new Date(date)),
	);

	// RFC 822 date for RSS
	eleventyConfig.addFilter("rfc822", (date) =>
		new Date(date).toUTCString(),
	);

	eleventyConfig.addFilter("readingTime", (html) => {
		const text = String(html ?? "")
			.replace(/<[^>]+>/g, " ")
			.replace(/&[a-z#0-9]+;/gi, " ");
		const words = text.trim().split(/\s+/).filter(Boolean).length;
		return Math.max(1, Math.ceil(words / 200));
	});

	eleventyConfig.addFilter("absoluteUrl", (url, base) => {
		try {
			return new URL(String(url), String(base)).toString();
		} catch {
			return String(url);
		}
	});
}

export const config = {
	dir: {
		input: "src",
		output: "_site",
		includes: "_includes",
		data: "_data",
	},
	// Markdown posts are plain Markdown: {{ and {% don't get interpreted as Liquid
	markdownTemplateEngine: false,
	// .html templates use Liquid (Eleventy's default), .md are posts
	templateFormats: ["md", "html"],
};
