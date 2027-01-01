import { beforeEach, describe, expect, it, vi } from "vitest";

// The module caches the settings for the life of the page, so each test loads its own copy.
const freshModule = async () => {
  vi.resetModules();
  return import("../reader-settings.js");
};

describe("reader settings", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  it("defaults to following the system, and reads like the markdown viewer", async () => {
    const { getSettings } = await freshModule();
    expect(getSettings()).toMatchObject({ theme: "system", contentFont: "mono", fontSize: 16, contentWidth: 75 });
  });

  // Typography is md-reader's, not storage's, so an older stored shape cannot strand a
  // returning visitor on values the site has moved off.
  it("takes only the theme from storage", async () => {
    const { SETTINGS_KEY } = await freshModule();
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ theme: "dark", contentFont: "sans", fontSize: 16 }));

    expect((await freshModule()).getSettings()).toMatchObject({ theme: "dark", contentFont: "mono", fontSize: 16 });
  });

  it("writes back the theme and nothing else", async () => {
    const { updateSettings, SETTINGS_KEY } = await freshModule();
    updateSettings({ theme: "light" });

    expect(JSON.parse(localStorage.getItem(SETTINGS_KEY))).toEqual({ theme: "light" });
  });

  it("carries a theme saved under the old key over to the new one", async () => {
    localStorage.setItem("theme-preference", "dark");

    const { getSettings, SETTINGS_KEY } = await freshModule();
    expect(getSettings().theme).toBe("dark");
    expect(JSON.parse(localStorage.getItem(SETTINGS_KEY)).theme).toBe("dark");
    // Migrated once, then forgotten.
    expect(localStorage.getItem("theme-preference")).toBeNull();
  });

  it("ignores a junk value under the old key", async () => {
    localStorage.setItem("theme-preference", "chartreuse");

    const { getSettings } = await freshModule();
    expect(getSettings().theme).toBe("system");
  });

  it("does not let the old key override an explicit new choice", async () => {
    const { SETTINGS_KEY } = await freshModule();
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ theme: "light" }));
    localStorage.setItem("theme-preference", "dark");

    expect((await freshModule()).getSettings().theme).toBe("light");
  });

  it("survives storage being unavailable", async () => {
    const getItem = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("denied");
    });
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("denied");
    });

    const { getSettings, updateSettings } = await freshModule();
    expect(getSettings().theme).toBe("system");
    expect(() => updateSettings({ theme: "dark" })).not.toThrow();
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    getItem.mockRestore();
    setItem.mockRestore();
  });
});
