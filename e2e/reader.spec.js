const { test, expect } = require("@playwright/test");

// Pages are visited at the address the site publishes, with the trailing slash. GitHub Pages
// redirects the address without it, the local preview server does not.
// This post has headings, several code fences and a mermaid diagram, so it exercises the
// whole reading layer.
const POST = "/blog/triangle-of-success/";

test.describe("Article reader", () => {
  test("the contents rail lists the post's headings", async ({ page }) => {
    await page.goto(POST);

    const rail = page.locator(".mdr-toc");
    await expect(rail).toBeVisible();
    await expect(rail.getByText("Contents")).toBeVisible();
    expect(await rail.locator("a[data-target]").count()).toBeGreaterThan(1);
  });

  const edges = (page, selector) =>
    page.locator(selector).first().evaluate((el) => {
      const { left, right } = el.getBoundingClientRect();
      return { left, right };
    });

  // Both reads happen inside the same poll, so a measurement taken mid-transition is retried
  // rather than compared against a column that has since moved.
  const offBy = async (page, [aSelector, aEdge], [bSelector, bEdge]) => {
    const [a, b] = await Promise.all([edges(page, aSelector), edges(page, bSelector)]);
    return Math.abs(a[aEdge] - b[bEdge]);
  };

  // The text and the rail are one block centred in the window, rather than a rail hung off the
  // window's edge with the text centred in the leftovers.
  test("the text and the contents are one block, centred together", async ({ page }) => {
    await page.goto(POST);

    // The rail stands one of .mdr-main's gutters away from the prose, which is the gap the
    // text column keeps from anything beside it.
    await expect
      .poll(async () => {
        const [prose, rail] = await Promise.all([edges(page, ".markdown-body"), edges(page, ".mdr-toc")]);
        return Math.abs(rail.left - prose.right - 40);
      })
      .toBeLessThan(1);

    // What is left of the window is the same on both sides of the block.
    const { width } = page.viewportSize();
    const [main, rail] = await Promise.all([edges(page, ".mdr-main"), edges(page, ".mdr-toc")]);
    expect(Math.abs(main.left - (width - rail.right))).toBeLessThan(1);
  });

  // The bar is as wide as the window; what is in it spans the block below it. Both edges are
  // checked, because the name is pinned to one of them and the controls to the other.
  test("the bar spans the block below it and moves with it", async ({ page }) => {
    await page.goto(POST);

    // Open, the block ends at the rail, so the bar's controls do too.
    await expect.poll(() => offBy(page, [".site-title", "left"], [".markdown-body", "left"])).toBeLessThan(1);
    await expect.poll(() => offBy(page, [".theme-toggle", "right"], [".mdr-toc", "right"])).toBeLessThan(1);
    const inset = (await edges(page, ".site-title")).left;

    // Closing the rail takes its column out of the block. What is left — the text — recentres,
    // and the bar narrows onto it.
    await page.getByRole("button", { name: /toggle table of contents/i }).click();
    await expect.poll(async () => (await edges(page, ".site-title")).left).toBeGreaterThan(inset);
    await expect.poll(() => offBy(page, [".site-title", "left"], [".markdown-body", "left"])).toBeLessThan(1);
    await expect.poll(() => offBy(page, [".theme-toggle", "right"], [".markdown-body", "right"])).toBeLessThan(1);
  });

  // The switch sits on the block's right edge, which is the edge the bar's controls end on.
  test("the contents button ends where the bar does, in both states", async ({ page }) => {
    await page.goto(POST);

    await expect.poll(() => offBy(page, [".toc-toggle", "right"], [".theme-toggle", "right"])).toBeLessThan(1);

    await page.getByRole("button", { name: /toggle table of contents/i }).click();
    await expect.poll(() => offBy(page, [".toc-toggle", "right"], [".theme-toggle", "right"])).toBeLessThan(1);
  });

  test("a contents link jumps to its heading and marks itself current", async ({ page }) => {
    await page.goto(POST);

    const link = page.locator(".mdr-toc a[data-target]").nth(1);
    const target = await link.getAttribute("data-target");
    await link.click();

    await expect(page).toHaveURL(new RegExp(`#${target}$`));
    const heading = page.locator(`#${target}`);
    await expect(heading).toBeInViewport();
    await expect(page.locator(`.mdr-toc a[data-target="${target}"]`)).toHaveClass(/active/);
  });

  test("headings get ids so they can be linked", async ({ page }) => {
    await page.goto(POST);
    // The ids are assigned once the reader mounts, so wait for that rather than for load.
    await expect(page.locator(".mdr-toc a[data-target]").first()).toBeVisible();

    const ids = await page.locator(".markdown-body h2").evaluateAll((hs) => hs.map((h) => h.id));
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.every(Boolean)).toBe(true);
  });

  test("code blocks get a copy button and a language tag", async ({ page }) => {
    await page.goto(POST);

    const block = page.locator(".code-block").first();
    await expect(block).toBeVisible();
    await expect(block.locator(".copy-btn")).toBeVisible();
    expect(await page.locator(".code-block .code-lang").count()).toBeGreaterThan(0);
  });

  test("code is syntax highlighted", async ({ page }) => {
    await page.goto(POST);
    await expect(page.locator(".code-block code.hljs").first()).toBeVisible();
  });

  test("the mermaid fence is drawn as a diagram", async ({ page }) => {
    await page.goto(POST);

    const diagram = page.locator(".mermaid-block");
    await expect(diagram).toHaveAttribute("data-state", "done", { timeout: 20000 });
    await expect(diagram.locator(".mermaid-svg svg")).toBeVisible();
    // The source is replaced by the drawing, not shown alongside it.
    await expect(diagram.locator(".mermaid-src")).toBeHidden();
  });

  test("clicking a diagram opens it full screen", async ({ page }) => {
    await page.goto(POST);
    await expect(page.locator(".mermaid-block")).toHaveAttribute("data-state", "done", { timeout: 20000 });

    await page.locator(".mermaid-svg").click();
    const lightbox = page.locator(".mdr-lightbox");
    await expect(lightbox).toBeVisible();
    await expect(lightbox.locator(".mdr-lb-svg svg")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
  });
});

// Below md-reader's rail breakpoint there is no column for the contents, so the same button
// opens them over the article instead.
test.describe("Contents on a narrow screen", () => {
  test.use({ viewport: { width: 390, height: 780 } });

  test("the button opens the contents over the article and they stay open through a jump", async ({ page }) => {
    await page.goto(POST);

    const toggle = page.getByRole("button", { name: /toggle table of contents/i });
    const rail = page.locator(".mdr-toc");
    // The rail costs the article its width here, so it starts out of the way.
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(rail).toBeHidden();

    await toggle.click();
    await expect(rail).toBeVisible();
    // Over the article rather than beside it, hung from the right under the button, and narrow
    // enough that the article is still visibly there behind it.
    const box = await rail.boundingBox();
    expect(box.width).toBeCloseTo(390 * 0.6, 0);
    expect(box.x + box.width).toBeCloseTo(390, 0);

    // Tapped with a thumb rather than picked with a pointer: the headings read at the article's
    // own size here, at every depth.
    for (const link of await rail.locator("a[data-target]").all()) {
      await expect(link).toHaveCSS("font-size", "16px");
    }

    // The button that opened it floats under the bar and over the sheet, so the way out is
    // where the way in was.
    const button = await toggle.boundingBox();
    expect(button.y).toBeGreaterThanOrEqual(48);
    expect(button.x).toBeGreaterThan(box.x);

    // Picking a section moves the article behind the sheet and leaves the sheet where it is, so
    // the next section is one tap away rather than a reopen away.
    const link = rail.locator("a[data-target]").nth(1);
    const target = await link.getAttribute("data-target");
    await link.click();

    await expect(rail).toBeVisible();
    await expect(page.locator(`#${target}`)).toBeInViewport();
  });

  test("tapping the article and pressing Escape both close the contents", async ({ page }) => {
    await page.goto(POST);

    const toggle = page.getByRole("button", { name: /toggle table of contents/i });
    const rail = page.locator(".mdr-toc");

    await toggle.click();
    await expect(rail).toBeVisible();
    await page.locator(".toc-scrim").click({ position: { x: 120, y: 500 } });
    await expect(rail).toBeHidden();

    await toggle.click();
    await expect(rail).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(rail).toBeHidden();
  });
});

// A synced article: its code blocks carry region markers that the markdown renderer knows nothing
// about, so the folds are made in the browser.
test.describe("Folded code regions", () => {
  const POST_WITH_REGIONS = "/blog/modular-agents-architecture/";
  const folded = ".code-block:has(details.code-region)";

  test("a block with region markers arrives folded", async ({ page }) => {
    await page.goto(POST_WITH_REGIONS);

    const block = page.locator(folded).first();
    await expect(block).toBeVisible();
    const region = block.locator("details.code-region").first();
    await expect(region).not.toHaveAttribute("open", /.*/);
    await expect(region.locator("summary")).toContainText("Needed from earlier sections");
    // The markers themselves are the fold, not something left in the code.
    await expect(block.locator("pre")).not.toContainText("# endregion");
  });

  test("the fold-all button opens and closes every region of its block", async ({ page }) => {
    await page.goto(POST_WITH_REGIONS);

    const block = page.locator(folded).first();
    const fold = block.locator(".fold-btn").first();
    await expect(fold).toHaveText("Expand all");

    await fold.click();
    await expect(fold).toHaveText("Collapse all");
    const open = await block.locator("details.code-region").evaluateAll((ds) => ds.every((d) => d.open));
    expect(open).toBe(true);

    await fold.click();
    await expect(fold).toHaveText("Expand all");
  });

  test("highlighting colors the folded code without flattening the fold", async ({ page }) => {
    await page.goto(POST_WITH_REGIONS);

    const block = page.locator(folded).first();
    await expect(block.locator("code.hljs")).toBeVisible();
    await block.locator(".fold-btn").first().click();
    // The region still exists, and the code inside it came out as tokens rather than plain text.
    await expect(block.locator("details.code-region .code-part .hljs-keyword").first()).toBeVisible();
  });

  test("the copy button has the code as it was written", async ({ page }) => {
    await page.goto(POST_WITH_REGIONS);

    const block = page.locator(folded).first();
    await expect(block).toHaveAttribute("data-code", /# region/);
  });
});
