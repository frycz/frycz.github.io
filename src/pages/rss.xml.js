import rss from "@astrojs/rss";
import site from "../lib/site.mjs";
import { sortedCollection } from "../lib/content.js";

// One feed for posts and projects together, newest first, with the full article in each item.
// Item links keep the address the feed has always used, without the trailing slash, so feed
// readers do not see every item as new.
export async function GET() {
  const posts = await sortedCollection("blog");
  const projects = await sortedCollection("projects");

  const items = [
    ...posts.map((entry) => ({ entry, path: "blog" })),
    ...projects.map((entry) => ({ entry, path: "projects" })),
  ]
    .sort((a, b) => (a.entry.data.date < b.entry.data.date ? 1 : a.entry.data.date > b.entry.data.date ? -1 : 0))
    .map(({ entry, path }) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: new Date(entry.data.date),
      link: `${site.siteUrl}/${path}/${entry.data.slug}`,
      content: entry.rendered.html,
      customData: `<guid isPermaLink="false">${site.siteUrl}/${path}/${entry.data.slug}</guid>`,
    }));

  return rss({
    title: site.author,
    description: site.description,
    site: site.siteUrl,
    trailingSlash: false,
    items,
  });
}
