import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { version } from "../../package.json";
import changelogText from "../../CHANGELOG.md?raw";
import { versionsOf } from "../../vendor/hub-kit/elements/changelog.js";
import { defineChangelogPanel, loadChangelog } from "../changelogPanel.js";

const memoryStorage = () => ({ getItem: () => null, setItem: () => {} });

function mountLine() {
  const line = document.createElement("hub-changelog");
  line.setAttribute("version", version);
  line.setAttribute("app-id", "quizz-web-page");
  line.storage = memoryStorage();
  line.load = loadChangelog;
  document.body.append(line);
  return line;
}

const keydown = (target, key) =>
  target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));

describe("changelog panel", () => {
  beforeAll(() => {
    defineChangelogPanel();
  });

  afterEach(() => {
    document.body.replaceChildren();
    document.documentElement.classList.remove("hub-changelog-open");
  });

  it("the version line shows the version of package.json", () => {
    const line = mountLine();
    const button = line.querySelector(".hub-changelog-line");
    expect(button.textContent).toContain(`Version ${version}`);
  });

  it("the panel opens with the top entry of CHANGELOG.md, and Escape closes it", async () => {
    const line = mountLine();
    const top = versionsOf(changelogText)[0];
    expect(top.version).toBe(version);

    line.querySelector(".hub-changelog-line").click();

    await vi.waitFor(() => {
      const heading = document.querySelector(".hub-changelog-heading");
      expect(heading?.textContent).toContain(`Version ${top.version}`);
    });
    const dialog = document.querySelector(".hub-changelog-panel");
    expect(dialog.getAttribute("role")).toBe("dialog");
    expect(document.activeElement).toBe(document.querySelector(".hub-changelog-close"));

    keydown(document.activeElement, "Escape");

    expect(document.querySelector(".hub-changelog-backdrop")).toBeNull();
    expect(document.activeElement).toBe(line.querySelector(".hub-changelog-line"));
  });
});
