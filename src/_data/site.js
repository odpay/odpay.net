import { statSync } from "node:fs";

function fileDate(file) {
	try {
		return statSync(file).mtime.toISOString().slice(0, 10);
	} catch {
		return undefined;
	}
}

export default {
	url: "https://odpay.net",
	title: "odpay",
	author: "odpay",
	authorName: "Josh (odpay) Mitchell",
	description:
		"Josh (odpay) Mitchell's personal website. Founder & CEO of Zenith.",
	blogDescription:
		"Posts and notes by Josh (odpay) Mitchell, founder & CEO of Zenith.",
	ogImage: "https://odpay.net/88x31.gif",
	ogImageWidth: 88,
	ogImageHeight: 31,
	homeLastmod: fileDate("src/index.html"),
};
