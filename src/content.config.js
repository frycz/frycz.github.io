import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The frontmatter every post and project carries. The date stays the string it was written
// as, so the ISO form in the page head and the feed is exactly what the author typed. Other
// fields (series links, sync metadata) are allowed through untouched.
const schema = z
  .object({
    title: z.string(),
    // An unquoted YAML date arrives as a Date, a quoted one as a string.
    date: z.preprocess((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v), z.string()),
    slug: z.string(),
    description: z.string().optional(),
  })
  .passthrough();

// The slug from the frontmatter is the entry's id, so a page's address never depends on its
// file name.
const generateId = ({ data }) => data.slug;

const blog = defineCollection({
  // Files prefixed with "_" are drafts and are not published.
  loader: glob({ pattern: ["**/*.md", "!**/_*"], base: "./content/blog", generateId }),
  schema,
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./content/projects", generateId }),
  schema,
});

export const collections = { blog, projects };
