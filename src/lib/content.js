import { getCollection } from "astro:content";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// "September 21, 2025" from "2025-09-21": the format the site has always shown, with the day
// padded to two digits. Read from the string itself, so no time zone can move the day.
export function formatDate(iso) {
  const [year, month, day] = iso.slice(0, 10).split("-");
  return `${MONTHS[Number(month) - 1]} ${day}, ${year}`;
}

// A collection newest first, the order every list on the site uses.
export async function sortedCollection(name) {
  const entries = await getCollection(name);
  return entries.sort((a, b) => (a.data.date < b.data.date ? 1 : a.data.date > b.data.date ? -1 : 0));
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#x27": "'", nbsp: " " };

// The first words of an entry's rendered text, for a page without a description of its own.
// Inline markup disappears and block boundaries become spaces, so a link reads as its text.
export function excerpt(entry, length = 160) {
  const text = (entry.rendered?.html ?? "")
    .replace(/<\/?(p|h[1-6]|li|ul|ol|pre|blockquote|hr|br|table|tr|td|th|div)\b[^>]*>/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (_, e) => ENTITIES[e])
    .replace(/\s+/g, " ")
    .trim();
  return prune(text, length, "…");
}

// underscore.string's prune, which is how Gatsby cut its excerpts, so the lists read the same as
// they did. It never leaves half a word, and it counts only letters as part of a word.
function prune(str, length, pruneStr) {
  if (str.length <= length) return str;
  const tmpl = (c) => (c.toUpperCase() !== c.toLowerCase() ? "A" : " ");
  let template = str.slice(0, length + 1).replace(/.(?=\W*\w*$)/g, tmpl);
  if (template.slice(template.length - 2).match(/\w\w/)) template = template.replace(/\s*\S+$/, "");
  else template = template.slice(0, template.length - 1).trimEnd();
  return (template + pruneStr).length > str.length ? str : str.slice(0, template.length) + pruneStr;
}

// The build date in the footer. Computed once per build, when this module is first loaded.
export const buildDate =
  new Date().toLocaleString("sv-SE", { timeZone: "Europe/Warsaw" }).slice(0, 16) + " CET";
