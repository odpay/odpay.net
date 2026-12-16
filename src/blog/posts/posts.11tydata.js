import { slugify } from "../../../lib/slugify.js";
import { excerptFromMarkdown } from "../../../lib/excerpt.js";

function postDescription(data) {
	if (data.description) return data.description;
	if (data.blurb) return data.blurb;
	return excerptFromMarkdown(data.page.rawInput || "");
}

function isoDate(value) {
	return new Date(value).toISOString().slice(0, 10);
}

export default {
	layout: "layouts/post.html",
	tags: ["posts"],
	ogType: "article",
	eleventyComputed: {
		// /blog/<slug>/ where slug is front matter `slug`, else the post title,
		// else the file name. Set `draft: true` to keep a post out of the build.
		permalink: (data) => {
			if (data.draft) return false;
			const base = data.slug || data.title || data.page.fileSlug;
			return `/blog/${slugify(base) || data.page.fileSlug}/index.html`;
		},
		eleventyExcludeFromCollections: (data) => Boolean(data.draft),
		// Meta description: front matter `description`, else `blurb`, else an excerpt
		description: (data) => postDescription(data),
		jsonLd: (data) => {
			const url = `${data.site.url}${data.page.url}`;
			const image = new URL(data.image || data.site.ogImage, data.site.url).toString();
			const json = {
				"@context": "https://schema.org",
				"@type": "BlogPosting",
				headline: data.title,
				description: postDescription(data),
				datePublished: isoDate(data.date),
				dateModified: isoDate(data.updated || data.date),
				url,
				mainEntityOfPage: { "@type": "WebPage", "@id": url },
				author: { "@type": "Person", name: data.site.authorName, url: data.site.url },
				publisher: { "@type": "Person", name: data.site.authorName, url: data.site.url },
				image: [image],
			};
			return JSON.stringify(json).replace(/</g, "\\u003c");
		},
	},
};
