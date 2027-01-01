# Adam's Portfolio & Blog

A minimal, fast portfolio website with blog built using Astro. Features a clean monospace design with dark/light theme support.

## Features

- 📝 Blog with Markdown support
- 🌓 Dark/Light theme toggle with localStorage persistence
- ⚡ Fast static site generation with Astro
- 🎨 Minimal, text-first design with monospace fonts
- 📱 Responsive and accessible
- 🚀 Automated deployment to GitHub Pages

## Project Structure

```
.
├── content/
│   ├── blog/                  # Blog posts in Markdown
│   └── projects/              # Project pages in Markdown
├── public/                    # Files served as they are (robots.txt, images, redirects)
├── src/
│   ├── components/            # Astro components: bar, page title, footer, SEO tags
│   ├── layouts/
│   │   ├── BaseLayout.astro   # The document: head, theme bootstrap, global styles
│   │   ├── PageLayout.astro   # Every page that is not an article
│   │   └── ArticleLayout.astro # Posts and projects, with the contents rail
│   ├── lib/                   # Site identity, reader settings, dates and excerpts
│   ├── pages/                 # One file per route, including blog/[slug] and projects/[slug]
│   ├── scripts/article.js     # The article page in the browser: md-reader and the rail
│   ├── styles/global.css      # CSS on top of md-reader's stylesheets
│   └── content.config.js      # The blog and projects collections
├── astro.config.mjs           # Astro configuration
└── package.json               # Dependencies and scripts
```

## Setup

### Prerequisites

- Node.js 22.12+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:9000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production into `dist/`
- `npm run serve` - Serve the production build locally on port 9000. Build first!!!
- `npm run clean` - Remove the build and Astro's caches
- `npm test` - Run the unit tests (Vitest)
- `npm run test:e2e` - Build, serve and run the end-to-end tests (Playwright)

## Deployment to GitHub Pages

### Automatic Deployment

The site automatically deploys to GitHub Pages when you push to the `master` branch using GitHub Actions.

**Setup:**

1. Ensure GitHub Pages is enabled in your repository settings
2. Set the source to the `gh-pages` branch
3. Push to `master` branch - the workflow will automatically build and deploy

See [README.md](README.md) for the full publishing runbook.

## Adding Blog Posts

Create a new Markdown file in `content/blog/`:

```markdown
---
title: "Your Post Title"
date: "2024-01-15"
slug: "your-post-slug"
---

Your content here...
```

The post will automatically appear on the blog page and be accessible at `/blog/your-post-slug/`. Files whose name starts with `_` are drafts and are not published.

## Articles Synced From Another Repository

Some posts are written and kept elsewhere, and this repository holds a generated copy.
Those copies carry a `source` and a `generated` field in their frontmatter: edit the source, not the copy.

The manifest is the `ARTICLES` list at the top of [scripts/sync-articles.js](scripts/sync-articles.js),
with one entry per article: the source path relative to this repository, the slug, the title, the publication date and the description used by the RSS feed.

- `npm run sync:articles` rewrites the copies from their sources.
- `npm run sync:articles -- --check` reports copies that have fallen behind, and exits non-zero.
- `/publish-article` runs the sync and then reads the result for prose that only made sense in the source repository.

The copies are committed, because the build on CI checks out this repository alone and cannot reach the sources.
A source that is not on the machine is skipped rather than treated as an error, so the script is safe to run anywhere.

Code blocks in a synced article may carry `# region <name>` and `# endregion` marker lines.
These are folded away in the browser by `md-reader`, so a long block of definitions arrives collapsed under its name.

## Customization

### Update Personal Information

Edit the following files:
- [src/pages/index.astro](src/pages/index.astro) - Update work experience and projects
- [src/lib/site.mjs](src/lib/site.mjs) - Update site metadata
- [src/components/Footer.astro](src/components/Footer.astro) - Update footer text

### Modify Styles

All styles are in [src/styles/global.css](src/styles/global.css). CSS variables are used for theming:

```css
:root {
  --bg: #fafafa;
  --fg: #141618;
  --link: #0b64d6;
  /* ... */
}
```

### Change Color Scheme

Update the CSS variables in [src/styles/global.css](src/styles/global.css) for both light and dark modes.

## Original Design

The original static HTML page has been preserved as [_old_index.html](_old_index.html).

## License

MIT
